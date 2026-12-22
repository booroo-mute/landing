"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";
import { getUi } from "@/lib/ui";
import { ymReachGoal } from "@/lib/metrika";

// Проверка микрофона на /mic-test и /en/mic-test. Звук со страницы не уходит:
// уровень считает AnalyserNode, запись лежит в Blob этой вкладки. Сетевых
// запросов компонент не делает, кроме цели Метрики при первом доступе.
// Микрофон этим двум адресам разрешает отдельное правило Permissions-Policy
// в next.config.ts, на остальных страницах он закрыт.

type Phase = "idle" | "starting" | "live" | "error";
type ErrorKind = "denied" | "notFound" | "busy" | "unsupported";
type LevelKind = "none" | "quiet" | "good" | "loud";

const RECORD_SECONDS = 5;
/** Нижняя граница шкалы индикатора, дБ от полной шкалы. */
const METER_FLOOR_DB = -60;
/** Ниже этого пика за последние секунды считаем, что сигнала нет. */
const NONE_BELOW_DB = -55;
/** Ниже этого пика голос есть, но собеседнику его будет не хватать. */
const QUIET_BELOW_DB = -32;
/** Отсчёт у самой полной шкалы: звук обрезается. */
const CLIP_SAMPLE = 0.98;
/** Сколько ждём хоть один ненулевой отсчёт, прежде чем сказать про полную тишину. */
const SILENCE_AFTER_MS = 3000;

const LEVEL_COLOR: Record<LevelKind, string> = {
  none: "bg-text-secondary",
  quiet: "bg-accent-orange",
  good: "bg-accent",
  loud: "bg-accent-red",
};
const LEVEL_TEXT: Record<LevelKind, string> = {
  none: "text-text-secondary",
  quiet: "text-accent-orange",
  good: "text-accent",
  loud: "text-accent-red",
};

const primaryButton =
  "w-full sm:w-fit px-6 md:px-8 py-3 bg-accent text-background-primary body-text font-medium hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-default cursor-pointer";
const secondaryButton =
  "w-full sm:w-fit px-6 md:px-8 py-3 bg-transparent border border-[#494B4A] text-text-primary body-text font-medium hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-default cursor-pointer";

function errorKind(err: unknown): ErrorKind {
  const name = err instanceof DOMException || err instanceof Error ? err.name : "";
  if (name === "NotAllowedError" || name === "SecurityError") return "denied";
  if (name === "NotFoundError" || name === "OverconstrainedError") return "notFound";
  if (name === "NotReadableError" || name === "AbortError") return "busy";
  return "unsupported";
}

export default function MicTest() {
  const t = getUi(useLocale()).micTest;

  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<ErrorKind | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState("");
  const [level, setLevel] = useState<LevelKind>("none");
  const [silent, setSilent] = useState(false);
  const [noise, setNoise] = useState(true);
  const [canToggleNoise, setCanToggleNoise] = useState(true);
  const [canRecord, setCanRecord] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const frameRef = useRef(0);
  const barRef = useRef<HTMLDivElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);
  const urlRef = useRef<string | null>(null);
  const goalSentRef = useRef(false);
  /** Номер запуска: ответ getUserMedia от устаревшего запуска отбрасывается. */
  const runRef = useRef(0);

  const stopRecorder = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    recorderRef.current = null;
    setSecondsLeft(0);
  }, []);

  const release = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    stopRecorder();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    void contextRef.current?.close().catch(() => {});
    contextRef.current = null;
  }, [stopRecorder]);

  const start = useCallback(
    async (wantedDevice: string, wantedNoise: boolean) => {
      const run = ++runRef.current;
      release();
      setError(null);
      setSilent(false);
      setLevel("none");

      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setError("unsupported");
        setPhase("error");
        return;
      }
      // При смене микрофона или шумоподавления панель остаётся на месте.
      setPhase((current) => (current === "live" ? current : "starting"));

      // Эхоподавление выключено, чтобы запись не глушилась при прослушивании
      // через колонки; усиление оставлено браузеру, как в обычном звонке.
      const audio = (id: string): MediaTrackConstraints => ({
        ...(id ? { deviceId: { exact: id } } : {}),
        echoCancellation: false,
        autoGainControl: true,
        noiseSuppression: wantedNoise,
      });

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: audio(wantedDevice) });
      } catch (first) {
        // Выбранный раньше микрофон могли отключить: пробуем тот, что по умолчанию.
        if (wantedDevice && errorKind(first) === "notFound") {
          try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: audio("") });
          } catch (second) {
            if (run !== runRef.current) return;
            setError(errorKind(second));
            setPhase("error");
            return;
          }
        } else {
          if (run !== runRef.current) return;
          setError(errorKind(first));
          setPhase("error");
          return;
        }
      }
      if (run !== runRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;

      const track = stream.getAudioTracks()[0];
      const settings = track?.getSettings() ?? {};
      setDeviceId(settings.deviceId ?? "");
      const supported = navigator.mediaDevices.getSupportedConstraints?.() ?? {};
      setCanToggleNoise(Boolean(supported.noiseSuppression));
      if (typeof settings.noiseSuppression === "boolean") setNoise(settings.noiseSuppression);
      setCanRecord(typeof MediaRecorder !== "undefined");

      try {
        const list = await navigator.mediaDevices.enumerateDevices();
        if (run === runRef.current) setDevices(list.filter((d) => d.kind === "audioinput" && d.deviceId));
      } catch {
        // Без списка остаётся микрофон по умолчанию.
      }

      const AudioContextClass =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) {
        release();
        setError("unsupported");
        setPhase("error");
        return;
      }
      const context = new AudioContextClass();
      contextRef.current = context;
      void context.resume().catch(() => {});
      const analyser = context.createAnalyser();
      analyser.fftSize = 2048;
      // К выходу узел не подключаем: человек не должен слышать себя с задержкой.
      context.createMediaStreamSource(stream).connect(analyser);

      const samples = new Float32Array(analyser.fftSize);
      const startedAt = performance.now();
      let shown = 0;
      let recentPeak = 0;
      let clippedUntil = 0;
      let heardAnything = false;
      let lastStatusAt = 0;

      const tick = (now: number) => {
        analyser.getFloatTimeDomainData(samples);
        let peak = 0;
        for (let i = 0; i < samples.length; i++) {
          const v = Math.abs(samples[i]);
          if (v > peak) peak = v;
        }
        if (peak > 0) heardAnything = true;
        if (peak >= CLIP_SAMPLE) clippedUntil = now + 1500;
        recentPeak = Math.max(peak, recentPeak * 0.985);

        // Полоска идёт по пику, как и подпись: при перегрузе она доходит до края.
        const db = peak > 0 ? 20 * Math.log10(peak) : METER_FLOOR_DB;
        const target = Math.min(1, Math.max(0, (db - METER_FLOOR_DB) / -METER_FLOOR_DB));
        shown = target > shown ? target : Math.max(target, shown - 0.02);
        if (barRef.current) barRef.current.style.transform = `scaleX(${shown.toFixed(3)})`;

        if (now - lastStatusAt > 250) {
          lastStatusAt = now;
          const peakDb = recentPeak > 0 ? 20 * Math.log10(recentPeak) : -Infinity;
          setLevel(
            now < clippedUntil ? "loud" : peakDb < NONE_BELOW_DB ? "none" : peakDb < QUIET_BELOW_DB ? "quiet" : "good",
          );
          setSilent(!heardAnything && now - startedAt > SILENCE_AFTER_MS);
        }
        frameRef.current = requestAnimationFrame(tick);
      };
      frameRef.current = requestAnimationFrame(tick);

      setPhase("live");
      if (!goalSentRef.current) {
        goalSentRef.current = true;
        ymReachGoal("mic_test_start");
      }
    },
    [release],
  );

  const stop = useCallback(() => {
    runRef.current++;
    release();
    setPhase("idle");
  }, [release]);

  const record = useCallback(() => {
    const stream = streamRef.current;
    if (!stream || typeof MediaRecorder === "undefined") return;
    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream);
    } catch {
      setCanRecord(false);
      return;
    }
    const chunks: Blob[] = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    };
    recorder.onstop = () => {
      if (chunks.length === 0) return;
      const url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || chunks[0].type }));
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      urlRef.current = url;
      setRecordingUrl(url);
    };
    recorderRef.current = recorder;
    recorder.start();
    let left = RECORD_SECONDS;
    setSecondsLeft(left);
    timerRef.current = window.setInterval(() => {
      left -= 1;
      if (left <= 0) stopRecorder();
      else setSecondsLeft(left);
    }, 1000);
  }, [stopRecorder]);

  useEffect(() => {
    return () => {
      runRef.current++;
      release();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, [release]);

  const recording = secondsLeft > 0;

  if (phase === "idle" || phase === "starting") {
    return (
      <section className="bg-background-secondary p-4 md:p-6 flex flex-col gap-4">
        <button
          type="button"
          className={primaryButton}
          disabled={phase === "starting"}
          onClick={() => void start(deviceId, noise)}
        >
          {phase === "starting" ? t.starting : t.start}
        </button>
        <p className="body-text text-text-secondary">{t.permissionHint}</p>
        {recordingUrl && <Playback url={recordingUrl} title={t.playback} hint={t.playbackHint} />}
      </section>
    );
  }

  if (phase === "error" && error) {
    return (
      <section className="bg-background-secondary p-4 md:p-6 flex flex-col gap-4" role="alert">
        <div>
          <p className="title-medium-semibold">{t.errors[error].title}</p>
          <p className="body-text text-text-secondary mt-2">{t.errors[error].text}</p>
        </div>
        <button type="button" className={primaryButton} onClick={() => void start(deviceId, noise)}>
          {t.retry}
        </button>
        {error === "denied" && (
          <Link href={t.helpHref} className="body-text text-accent hover:underline">
            {t.helpLink}
          </Link>
        )}
      </section>
    );
  }

  return (
    <section className="bg-background-secondary p-4 md:p-6 flex flex-col gap-5 md:gap-6">
      <label className="flex flex-col gap-2">
        <span className="body-text font-medium">{t.device}</span>
        <select
          className="w-full bg-background-primary border border-[#494B4A] text-text-primary body-text px-3 py-2"
          value={deviceId}
          disabled={recording}
          onChange={(event) => void start(event.target.value, noise)}
        >
          {devices.length === 0 && <option value={deviceId}>{t.defaultDevice}</option>}
          {devices.map((device, i) => (
            <option key={device.deviceId} value={device.deviceId}>
              {device.label || `${t.device} ${i + 1}`}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <span className="body-text font-medium">{t.level}</span>
          <span className={`body-text font-medium ${LEVEL_TEXT[level]}`} aria-live="polite">
            {t.levels[level]}
          </span>
        </div>
        <div className="h-3 w-full bg-background-primary overflow-hidden" role="presentation">
          <div
            ref={barRef}
            className={`h-full w-full origin-left ${LEVEL_COLOR[level]}`}
            style={{ transform: "scaleX(0)" }}
          />
        </div>
        <p className="body-text text-text-secondary">{silent ? t.silence : t.levelHints[level]}</p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            className="w-5 h-5 accent-[#B5EF77]"
            checked={noise}
            disabled={!canToggleNoise || recording}
            onChange={(event) => {
              setNoise(event.target.checked);
              void start(deviceId, event.target.checked);
            }}
          />
          <span className="body-text font-medium">{t.noise}</span>
        </label>
        <p className="body-text text-text-secondary">{canToggleNoise ? t.noiseHint : t.noiseUnsupported}</p>
      </div>

      {canRecord ? (
        <div className="flex flex-col gap-3">
          <p className="body-text text-text-secondary">{t.readAloud}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="button" className={primaryButton} disabled={recording} onClick={record}>
              {recording ? t.recordingLeft.replace("{n}", String(secondsLeft)) : t.record}
            </button>
            <button type="button" className={secondaryButton} onClick={stop}>
              {t.stop}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="body-text text-text-secondary">{t.recordUnsupported}</p>
          <button type="button" className={secondaryButton} onClick={stop}>
            {t.stop}
          </button>
        </div>
      )}

      {recordingUrl && !recording && <Playback url={recordingUrl} title={t.playback} hint={t.playbackHint} />}
    </section>
  );
}

function Playback({ url, title, hint }: { url: string; title: string; hint: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="body-text font-medium">{title}</span>
      {/* key пересоздаёт плеер для каждой новой записи. */}
      <audio key={url} src={url} controls className="w-full" />
      <p className="body-text text-text-secondary">{hint}</p>
    </div>
  );
}
