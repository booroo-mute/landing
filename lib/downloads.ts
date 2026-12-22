// Windows: нативное приложение (Velopack): MuteSetup.exe лежит на сервере
// обновлений и всегда отдаёт последнюю стабильную сборку, так что ссылка
// не меняется от версии к версии; меняется только номер ниже. Дальше
// приложение обновляется само.
// macOS: нативное приложение (Sparkle) с 8 октября 2026. Mute.dmg на том же
// сервере обновлений всегда указывает на последнюю стабильную сборку, так
// что ссылка тоже постоянная; меняется только номер ниже. Только Apple
// Silicon и macOS 14+, это сказано на /download и в /install/macos.
const MACOS_VERSION = '1.3.1'

export const DOWNLOAD_CONFIG = {
  // Дата последнего релиза на странице: dateModified /download берёт её,
  // если она новее ручной DOWNLOAD_UPDATED, чтобы страница «свежела» с
  // каждым релизом без правки lib/site.ts.
  released: '2026-12-23',
  versions: {
    windows: '1.3.0',
    macos: MACOS_VERSION,
  },
  // Размер установщиков в мегабайтах (десятичных), округлённо. Снимается
  // заголовком Content-Length у файлов ниже и обновляется вместе с версией:
  // curl -sI <ссылка> | grep -i content-length. Windows на 23.12.2026 (1.3.0): 42 102 298 байт,
  // Mac на 23.12.2026 (1.3.1): 31 949 190 байт.
  sizesMb: {
    windows: 42,
    macos: 32,
  },
  files: {
    windows: 'https://beta.mute.ac/updates/win/x64/stable/MuteSetup.exe',
    macos: 'https://beta.mute.ac/updates/mac/arm64/stable/Mute.dmg',
  },
  webVersion: 'https://beta.mute.ac/welcome',
}

export function getDownloadUrl(os: 'windows' | 'macos'): string {
  return DOWNLOAD_CONFIG.files[os]
}
