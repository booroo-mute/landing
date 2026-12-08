import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, OG_SITE, SITE_URL, DISCORD_ALTERNATIVE_UPDATED } from "@/lib/site";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import { FACTS } from "@/lib/facts";
import { FAQ_ITEMS, type FaqItem } from "@/lib/faq";
import { SOFTWARE_APPLICATION_SCHEMA, webPageSchema } from "@/lib/schema";

const TITLE = "Аналог и замена Discord в России 2026 — Mute, без VPN";
const DESCRIPTION =
  "Замена Discord в России без VPN для ПК и браузера: Mute — бесплатный голосовой чат для игр с демонстрацией экрана, комнаты до 8 человек. Сравнение по пунктам.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/discord-alternative" },
  openGraph: {
    ...OG_SITE,
    title: "Аналог и замена Discord в России — Mute",
    description:
      "Бесплатный голосовой чат для игр, работает без VPN. Сравнение Mute и Discord по пунктам.",
    url: "/discord-alternative",
    images: [DEFAULT_OG_IMAGE],
    type: "article",
    modifiedTime: DISCORD_ALTERNATIVE_UPDATED,
  },
};

const comparisonRows: Array<{ label: string; mute: string; discord: string }> = [
  { label: "Доступ из России", mute: "Работает без VPN", discord: "Доступ ограничен с октября 2024" },
  { label: "Цена", mute: "Бесплатно, без подписок", discord: "Бесплатно + платный Nitro" },
  { label: "Что внутри", mute: "Друзья, звонки, видео, чаты, демонстрация экрана", discord: "То же плюс серверы, каналы, роли, магазин, Nitro" },
  { label: "Звонки 1-1", mute: "Без ограничений по времени", discord: "Есть" },
  { label: "Видеозвонки", mute: "Есть, в фирменном пиксельном ретро-стиле (отключается)", discord: "Есть" },
  { label: "Демонстрация экрана", mute: "Есть, со звуком, в приложении и в браузере", discord: "Есть (Go Live)" },
  { label: "Шумоподавление", mute: "Включено сразу, без настройки", discord: "Есть" },
  { label: "Режим рации (push-to-talk)", mute: "Есть в приложениях для Windows и macOS", discord: "Есть" },
  { label: "Организация звонков", mute: `Звонки 1:1 и комнаты до ${FACTS.roomLimit} участников`, discord: "Личные звонки и голосовые каналы серверов" },
  { label: "Текстовые чаты", mute: "Личные и групповые", discord: "Личные, групповые, каналы" },
  { label: "Публичные сообщества", mute: "Нет — только свой круг", discord: "Да, основной сценарий" },
  { label: "Сложность", mute: "Позвонить можно сразу после регистрации", discord: "Серверы, роли, права, настройки" },
  { label: "Платформы", mute: "ПК (Windows, macOS) и браузер", discord: "Windows, macOS, Linux, iOS, Android, браузер" },
  { label: "Язык интерфейса", mute: "Русский, английский, японский, казахский, грузинский, армянский", discord: "Русский (частично)" },
];

// В поиске это слово чаще пишут кириллицей («аналог дискорда»), поэтому один
// вопрос страницы задан именно так: на сайте иначе не было ни одной формы,
// которую люди набирают.
const optionRows: Array<{ name: string; who: string; start: string; share: string; price: string }> = [
  { name: "Mute", who: "Своя компания до 8 человек", start: "Регистрация и ссылка-приглашение, в браузере или в приложении", share: "Есть, со звуком", price: "Бесплатно" },
  { name: "TeamSpeak", who: "Клан или сообщество с каналами и правами", start: "Свой сервер и администратор", share: "Есть в шестой версии", price: "Клиент бесплатный, аренда сервера платная" },
  { name: "Mumble", who: "Те, кто уже держит свой сервер", start: "Свой сервер и настройка вручную", share: "Нет, только голос", price: "Бесплатно, сервер за свой счёт" },
  { name: "Войс самой игры", who: "Случайные тиммейты и короткие сессии", start: "Ничего, он уже в игре", share: "Нет", price: "Бесплатно" },
  { name: "Видеоконференции", who: "Рабочие созвоны и учёба", start: "Новая встреча каждый раз", share: "Есть", price: "Бесплатно с лимитами" },
  { name: "Звонки в Steam", who: "Те, кто и так сидит в Steam", start: "Ничего, друзья уже в списке; у части игроков в России звонок висит на «Подключении»", share: "Отдельно, через трансляцию Steam", price: "Бесплатно" },
  { name: "Звонки в Telegram", who: "В России для игр не годятся", start: "Звонки ограничены с 13 августа 2025 года", share: "Есть", price: "Бесплатно" },
];

// Вордстат 25.10–23.11.2026: «аналог дискорда» 7 615, «замена дискорду» 1 571,
// «альтернатива дискорду» 1 128, «вместо дискорда» 1 104; частые хвосты:
// «для пк», «в россии», «что использовать вместо», «без впн», «2026».
const pageFaqTop: FaqItem[] = [
  {
    question: "Чем заменить Дискорд в России в 2026 году?",
    answer:
      "Смотря для чего. Своей компании до 8 человек подойдёт Mute: бесплатный голосовой чат для игр, работает в России без VPN, в браузере и в приложении для Windows и macOS. Клану с каналами и правами нужен TeamSpeak со своим сервером. Для рабочих созвонов хватит видеоконференций.",
  },
  {
    question: "Какой аналог Дискорда работает без VPN?",
    answer:
      "Mute работает в России без VPN: и веб-версия, и приложения. Регистрация по нику, почте и паролю, номер телефона не нужен.",
  },
  {
    question: "Есть ли бесплатная замена Дискорда для ПК?",
    answer:
      "Да. Mute бесплатный целиком, подписок и платных функций в нём нет. Приложение есть для Windows 10 и 11 и для macOS, а без установки всё то же работает во вкладке браузера.",
  },
];
// Проба в ChatGPT 2.12.2026: на вопрос про push-to-talk он ответил «нет».
// Прямого вопроса с ответом «да» на сайте не было.
const pttFaq: FaqItem = {
  question: "Есть ли в Mute режим рации (push-to-talk)?",
  answer:
    "Да, в приложениях для Windows и macOS. В настройках звука включите режим рации и выберите клавишу или кнопку мыши: микрофон передаёт голос, только пока она зажата, в том числе когда на экране игра. В веб-версии микрофон включается и выключается кнопкой.",
};
const pageFaq: FaqItem = {
  question: "Чем Mute отличается от других замен Дискорда?",
  answer:
    "Mute сделан для своей компании, а не для сообществ: в нём нет серверов, ролей и ботов, зато созвон начинается через минуту после регистрации, а экран показывается со звуком прямо из браузера. Если нужны каналы на сотни человек, ищите сервис с серверами.",
};
const faqSubset = [...pageFaqTop, ...FAQ_ITEMS.slice(0, 5), pttFaq, pageFaq];

const h2 = "title-medium-semibold mt-10 md:mt-12";
const h3 = "title-medium-semibold mt-6 md:mt-8";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";

export default function DiscordAlternativePage() {
  return (
    <>
      <JsonLd
        data={[
          SOFTWARE_APPLICATION_SCHEMA,
          webPageSchema({
            url: `${SITE_URL}/discord-alternative`,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: DISCORD_ALTERNATIVE_UPDATED,
          }),
        ]}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs items={[{ label: "Аналог Discord" }]} />

          <h1 className="title-large mt-6 md:mt-8">
            Аналог и замена Discord в России — Mute
          </h1>

          <div className="mt-6 md:mt-8 flex flex-col gap-5 md:gap-6">
            <p className="body-text text-text-secondary">
              Коротко: чем заменить Discord, зависит от того, сколько вас.
              Своей компании до 8 человек хватит Mute: это бесплатный
              голосовой чат для игр, он работает в России без VPN, в браузере
              и в приложении для ПК, со звонками, комнатами и демонстрацией
              экрана. Клану с каналами и правами нужен свой сервер TeamSpeak.
              Ниже сравнение по пунктам и остальные варианты.
            </p>
            <p className="body-text text-text-secondary">
              Осенью 2024 года доступ к Discord в России ограничили, и 8
              октября 2026-го этому исполнилось два года. Миллионам геймеров
              пришлось искать замену для голосовых созвонов. Mute — один из вариантов такой замены. Это бесплатный
              голосовой чат для ПК и браузера, который работает в России
              без VPN и сделан специально для игр и общения со своей компанией.
            </p>
            <p className="body-text text-text-secondary">
              Копировать Discord целиком мы не стали. В Mute нет публичных
              серверов, каналов и ролей, есть друзья, звонки один на один,
              комнаты до 8 человек, чаты и демонстрация экрана. Этого
              хватает, чтобы созвониться и играть, а настройка не
              растягивается на час.
            </p>
          </div>

          <h2 className={h2}>Mute и Discord: сравнение по пунктам</h2>
          <div className="mt-4 md:mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1F1F1F]">
                  <th className="body-text text-text-secondary font-normal py-3 pr-4"></th>
                  <th className="title-medium-semibold py-3 pr-4">Mute</th>
                  <th className="title-medium-semibold py-3">Discord</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-[#1F1F1F]">
                    <td className="body-text text-text-secondary py-3 pr-4">{row.label}</td>
                    <td className="body-text py-3 pr-4">{row.mute}</td>
                    <td className="body-text text-text-secondary py-3">{row.discord}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="body-text text-text-secondary mt-6 md:mt-8">
            Приложения Mute для Windows и macOS экономно расходуют
            оперативную память и ресурсы процессора.
            Голос, чаты, видео и показ экрана доступны в одном интерфейсе.
            Сравнительные замеры памяти и нагрузки на процессор в простое, во
            время звонка и при демонстрации экрана опубликуем, когда закончим
            их.
            Для Mac нужны Apple Silicon и macOS 14 или новее.
          </p>

          <p className="body-text text-text-secondary mt-4 md:mt-5">
            И про пинг. Mute не трогает трафик игры и никуда его не
            перенаправляет. Голос и игра используют интернет одновременно. Канал при
            этом общий: слабый Wi-Fi, загрузки и перегруженный компьютер
            ухудшат и игру, и звонок. Настраивать перед созвоном ничего не нужно.
          </p>

          <h2 className={h2}>Замена Дискорда для игр: что умеет Mute</h2>
          <p className={p}>
            Замену Дискорду обычно ищут с уточнением: с демонстрацией экрана,
            в браузере, на телефон, для слабого ПК, с шумоподавлением, для
            стрима, на PS5. По каждому пункту коротко.
          </p>

          {/* Вебмастер 23–29.09.2026: «аналог дискорда» идёт с тремя
              уточнениями: «с демонстрацией экрана» (10+ формулировок),
              «в браузере» и «в россии для пк». Заголовки в форме запросов. */}
          <h3 className={h3}>Аналог Discord с демонстрацией экрана и звуком</h3>
          <p className={p}>
            Показать весь экран или одно окно можно и в приложении, и в
            браузере, вместе со звуком: фильм, реплей или чужую игру слышно
            так же, как видно. Демонстрация бесплатная, как и всё остальное.
            Качество выбирается в меню демонстрации, до 1080p при 60 кадрах,
            зрителям хватит браузера на телефоне. Подробнее на странице про{" "}
            <Link href="/voice-chat/screen-share" className={link}>
              демонстрацию экрана
            </Link>
            .
          </p>

          <h3 className={h3}>Аналог Discord в браузере, без установки</h3>
          <p className={p}>
            Всё работает во вкладке на beta.mute.ac: звонки, комнаты, чаты,
            видео и экран. Ставить приложение не обязательно, а на чужом или
            школьном компьютере это единственный вариант. Аккаунт при этом
            нужен: ник, почта и пароль.
          </p>

          <h3 className={h3}>Аналог Discord без VPN</h3>
          <p className={p}>
            Mute открывается в России без VPN, и в браузере, и в приложении.
            Ничего дополнительно ставить и настраивать перед созвоном не
            нужно: зарегистрировались, позвали друга по ссылке и говорите.
          </p>

          <h3 className={h3}>Аналог Discord для ПК в России</h3>
          <p className={p}>
            Приложение есть для Windows 10 и 11 и для macOS, оно бесплатное и
            работает в России без VPN. Скачать его можно на странице{" "}
            <Link href="/download" className={link}>
              «Скачать»
            </Link>
            , обновляется оно само. Внутри то же, что в веб-версии: друзья,
            звонки один на один, комнаты до 8 человек и чаты.
          </p>

          <h3 className={h3}>На телефоне</h3>
          <p className={p}>
            Мобильного приложения нет, но та же веб-версия открывается в
            Safari на iPhone и в Chrome на Android. Как добавить её на
            домашний экран и дать доступ к микрофону, рассказано на странице{" "}
            <Link href="/voice-chat/phone" className={link}>
              про Mute на телефоне
            </Link>
            .
          </p>

          <h3 className={h3}>На слабом ПК</h3>
          <p className={p}>
            Скачайте лёгкое приложение Mute для Windows или совместимого Mac.
            Сравнивайте нагрузку в своём обычном сценарии: голосовой звонок,
            камера и демонстрация экрана требуют разных ресурсов. Веб-версия
            подходит, если устанавливать программу неудобно. Шумоподавление
            включено сразу. Если компьютеру не хватает производительности,
            Mute сам переходит на более лёгкое встроенное, а совсем выключить
            его можно в настройках звука. Обещать прирост
            FPS без измерений на вашей конфигурации мы не можем.
          </p>

          <h3 className={h3}>С шумоподавлением</h3>
          <p className={p}>
            Шумоподавление в Mute включено сразу, настраивать его не нужно.
            Режим «нажми и говори» есть в приложении для Windows и macOS, в
            настройках звука он называется{" "}
            <Link href="/help/rezhim-racii-push-to-talk" className={link}>режимом рации</Link>.
            В веб-версии
            микрофон включается и выключается кнопкой.
          </p>

          <h3 className={h3}>Для стрима</h3>
          <p className={p}>
            Голос для стрима с другом идёт из обычного звонка в отдельном
            окне. В OBS звук приложения захватывается отдельным источником,
            так что голос друзей можно пустить в эфир или оставить себе.
            Интеграции со стриминговыми площадками и оверлея в Mute нет. Как
            показать игру другу без стрима и чем это отличается от трансляции
            Steam и OBS, разобрано на странице{" "}
            <Link href="/voice-chat/screen-share" className={link}>
              про демонстрацию экрана
            </Link>
            .
          </p>

          <h3 className={h3}>На PS5 и Xbox</h3>
          <p className={p}>
            Приложения для приставок нет. Компании с консолями созваниваются в
            Mute на телефоне или ноутбуке рядом, игра остаётся на большом
            экране. Что на консоли работает без Discord, разобрано на странице{" "}
            <Link href="/voice-chat/console" className={link}>
              про голосовой чат для PS5 и Xbox
            </Link>
            .
          </p>

          {/* Подсказки обоих поисковиков: «где созвониться кроме дискорда»,
              «вместо дискорда», «где можно общаться с друзьями помимо
              дискорда» (01.10.2026). */}
          <h2 className={h2}>Что использовать вместо Discord: варианты по задачам</h2>
          <p className={p}>
            Одной замены на все случаи нет. Discord закрывал сразу несколько
            задач, и вместо него обычно берут то, что лучше подходит под
            свою: созвон компанией, клан с каналами или рабочие встречи.
          </p>
          <div className="mt-4 md:mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1F1F1F]">
                  <th className="title-medium-semibold py-3 pr-4">Вариант</th>
                  <th className="body-text text-text-secondary font-normal py-3 pr-4">Кому подходит</th>
                  <th className="body-text text-text-secondary font-normal py-3 pr-4">Что нужно для старта</th>
                  <th className="body-text text-text-secondary font-normal py-3 pr-4">Демонстрация экрана</th>
                  <th className="body-text text-text-secondary font-normal py-3">Цена</th>
                </tr>
              </thead>
              <tbody>
                {optionRows.map((row) => (
                  <tr key={row.name} className="border-b border-[#1F1F1F]">
                    <td className="body-text py-3 pr-4">{row.name}</td>
                    <td className="body-text text-text-secondary py-3 pr-4">{row.who}</td>
                    <td className="body-text text-text-secondary py-3 pr-4">{row.start}</td>
                    <td className="body-text text-text-secondary py-3 pr-4">{row.share}</td>
                    <td className="body-text text-text-secondary py-3">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={p}>
            Про два последних варианта стоит знать заранее, их часто советуют
            по привычке. Почему звонки в Steam у части игроков из России не
            соединяются и что с этим делать, разобрано в гайде{" "}
            <Link href="/games/steam" className={link}>
              «Не работают звонки в Steam»
            </Link>
            . Что случилось со звонками в мессенджерах, написано в заметке{" "}
            <Link href="/blog/ne-rabotayut-zvonki-v-telegram-i-whatsapp" className={link}>
              «Не работают звонки в Telegram и WhatsApp»
            </Link>
            .
          </p>

          <h2 className={h2}>Где общаться и созваниваться вместо Discord</h2>
          <p className={p}>
            Если Discord у компании не открывается, созвониться можно в трёх
            местах: во встроенном войсе игры, на своём сервере TeamSpeak или
            Mumble и в отдельном голосовом чате вроде Mute. Звонки в Telegram
            для этого больше не годятся, они ограничены с августа 2025 года.
            Mute из этих вариантов самый быстрый на старте: сервер поднимать
            не нужно, комната до 8 человек создаётся одной кнопкой, друзей
            зовут по ссылке-приглашению. Он бесплатный, работает в России
            без VPN, открывается в браузере без установки или ставится
            приложением на ПК. Шумоподавление включено сразу, экран
            показывается со звуком до 1080p при 60 кадрах. Компании из
            пяти человек, которая хочет играть вместе, этого хватает с
            запасом. Все три способа с плюсами и минусами
            разобраны в статье{" "}
            <Link href="/blog/kak-razgovarivat-s-drugom-onlayn" className={link}>
              «Как разговаривать с другом онлайн»
            </Link>
            , а как устроен сам{" "}
            <Link href="/voice-chat/sozvon" className={link}>
              созвон для игр
            </Link>
            , описано отдельно.
          </p>

          <h2 className={h2}>Другие замены Discord: TeamSpeak, Mumble, видеоконференции</h2>
          <p className={p}>
            Прежде чем выбирать, ответьте себе на два вопроса. Сколько вас:
            компания из пяти человек и клан на две сотни созваниваются
            по-разному. И кто в компании самый нетехнический человек:
            сервис выбирают по нему, потому что созваниваться всё равно
            будете там, куда смог зайти он.
          </p>
          <p className={p}>
            TeamSpeak это ветеран игровой связи с минимальной задержкой и
            лучшим звуком из всех вариантов. В шестой версии есть чаты,
            демонстрация экрана и серверы, которые TeamSpeak размещает сам,
            так что свой VPS не обязателен. Плата за это прежняя: кто-то
            должен создать сервер, раздать адрес и права, объяснить каждому,
            куда нажимать, и платить за аренду от нескольких сотен рублей в
            месяц. В компании со своим админом TeamSpeak живёт годами, в
            компании без него обычно не приживается. Mumble это открытый и
            бесплатный аналог TeamSpeak с ещё более аскетичным интерфейсом,
            вариант для тех, кто и так держит свой VPS. Телемост, Сбер Джаз и
            TrueConf работают без VPN и хороши для совещаний, но для игровых
            созвонов неудобны: встреча создаётся каждый раз заново, игровых
            функций нет, у бесплатных тарифов бывают лимиты по времени.
          </p>
          <p className={p}>
            Честная мера сравнения одна: сколько времени уходит у одной и той
            же компании из пяти человек от «давайте созвонимся» до разговора.
            С Mute это минут пять на всех: веб-версия или приложение,
            регистрация по нику и почте, друзей зовут ссылкой. С TeamSpeak
            дольше, и отпадает он чаще всего на шаге «а куда нажимать». Чего в
            Mute нет, тоже важно знать: публичных серверов, каналов, ролей и
            ботов и сквозного шифрования звонков. Режим рации, он же
            push-to-talk, есть в приложениях для Windows и macOS. И какой бы сервис
            вы ни выбрали, договоритесь в общем
            чате о запасном варианте на вечер, когда основной ляжет, а перед
            выбором устройте тестовый вечер: за один реальный созвон
            недостатки вылезают лучше, чем за неделю обсуждений.
          </p>

          <h2 className={h2}>Кому подойдёт Mute</h2>
          <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
            <li className="body-text text-text-secondary">
              Компаниям друзей, которые созваниваются ради игр и общения
            </li>
            <li className="body-text text-text-secondary">
              Тем, кому надоело перед каждым созвоном выяснять, у кого что
              открывается
            </li>
            <li className="body-text text-text-secondary">
              Тем, кто хочет лёгкое приложение без лишних настроек
            </li>
          </ul>

          <h2 className="title-medium-semibold mt-8 md:mt-10">Кому Mute не подойдёт</h2>
          <p className={p}>
            Если вы ведёте сообщество на сотни участников с каналами, ролями
            и ботами, в Mute вам будет тесно, таких инструментов в нём нет.
            Для больших публичных сообществ по-прежнему подойдёт Discord,
            если он у вас открывается, или свой сервер вроде TeamSpeak. Mute рассчитан на созвоны со своими.
          </p>

          <CtaBanner />

          <p className="body-text text-text-secondary mt-8 md:mt-10">
            Полезное по теме:{" "}
            <Link href="/blog/kak-razgovarivat-s-drugom-onlayn" className={link}>
              как разговаривать с другом онлайн
            </Link>
            ,{" "}
            <Link href="/install" className={link}>
              как установить Mute
            </Link>{" "}
            и{" "}
            <Link href="/releases" className={link}>
              что нового в последних версиях
            </Link>
            .
          </p>
        </article>
      </main>
      {/* FAQPage JSON-LD объявлен только на главной — дубль на двух URL
          выглядит для поисковиков как повторяющаяся разметка */}
      <FaqSection items={faqSubset} withSchema={false} />
      <Footer />
    </>
  );
}
