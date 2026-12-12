# Тексты для каталогов и площадок (Tier 1 плейбука)

Правила: только факты текущей версии. Номер версии в питчах не называем
(кормит нарратив «сырой проект»). Не обещать E2E-шифрование,
мобильные приложения и функции «в разработке». Формулировки на разных
площадках намеренно различаются — не выравнивать под одну.

Ассеты для всех площадок: логотип `public/mute-logo.png` (PNG 512×512) / `public/mute-icon.svg`,
скриншоты `public/screenshots/mute-voice-chat-group-call.webp` (звонок) и `public/screenshots/mute-voice-chat-text-chat.webp` (чат),
OG-баннер `public/open-graph.png` (1200×630).

---

## 1. AlternativeTo.net (EN)

**Short description (tagline):**
> Lightweight voice chat for gaming with friends: 1:1 calls, rooms for up to 8 people, and text chats. Free, no subscriptions. Works in Russia without a VPN.

**Full description:**
> Mute is a free voice chat app built for gaming with your own circle of friends. It deliberately skips the community features of Discord — there are no public servers, channels, roles, or bots. What you get instead is a friends list, unlimited 1:1 calls, voice rooms for up to 8 people, video calls with a signature retro pixel-phone look (optional), screen sharing, and personal and group text chats.
>
> The app is built on WebRTC with adaptive bitrate and echo cancellation, and it stays light enough not to compete with your game for resources. Native apps are available for Windows and macOS, and the web version runs in any modern browser, including on phones.
>
> Mute is developed by a small independent team and is notable as a Discord alternative that works in Russia, where Discord has been blocked since late 2024. The interface is Russian-first.
>
> Free, with no subscriptions or paid tiers.

**Поля:** License: Free • Platforms: Windows, Mac, Online/Web • Tags: voice-chat, gaming, discord-alternative, webrtc, voip

---

## 2. Wikidata

Не текст, а структурные поля. Создать элемент и заполнить:

| Поле | Значение |
|---|---|
| Label (en) | Mute |
| Description (en) | voice chat application for gamers |
| Label (ru) | Mute |
| Description (ru) | голосовой чат для геймеров |
| Alias | mute.ac |
| instance of (P31) | application (Q166142) |
| official website (P856) | https://mute.ac |
| operating system (P306) | Microsoft Windows (Q1406), macOS (Q14116) |
| instance of доп. | web application (Q189210) |
| language of work or name (P407) | Russian (Q7737) |
| copyright license / distribution | freeware (Q178285) |

Дату создания (inception, P571) указать по факту первого публичного релиза —
уточнить у команды. Разработчика (P178) добавить, когда появится
зарегистрированное юрлицо или устоявшееся имя команды.

---

## 3. startpack.ru (RU)

**Короткое описание:**
> Бесплатный голосовой чат для игр и замена Discord: звонки один на один, комнаты до 8 человек, личные и групповые чаты. Работает в России без VPN. Windows, macOS и веб-версия в браузере.

**Полное описание:**
> Mute (читается «мьют») — голосовой чат, сделанный под один сценарий: собраться голосом со своей компанией и поиграть. В нём нет публичных серверов, каналов, ролей и ботов, поэтому настройка не нужна вовсе: регистрация, список друзей, звонок.
>
> Возможности: звонки 1:1 без ограничения по времени, голосовые комнаты до 8 участников, видеозвонки в фирменном пиксельном ретро-стиле (отключается), демонстрация экрана, личные и групповые текстовые чаты, приглашения по ссылке. Приложения для Windows и macOS, веб-версия работает в любом современном браузере по WebRTC, в том числе на телефоне.
>
> Сервис полностью работает в России, VPN не требуется. Бесплатно, без подписок и платных тарифов. Проект развивает небольшая независимая команда, новости выходят в Telegram-канале @mutecalls.

---

## 4. productradar.ru (RU)

Актуальная версия карточки со всеми полями и ассетами: `docs/external/2026-09-productradar.md`. Ниже — первая заготовка.

**Слоган:**
> Голосовой чат для игр, который работает без VPN

**Описание:**
> После блокировки Discord созвоны на игры превратились в лотерею: у кого сегодня что открывается. Mute (читается «мьют») — наша попытка вернуть всё как было: лёгкий голосовой чат без серверов, каналов и настроек. Друзья, звонки 1:1 с видео, комнаты до 8 человек, чаты, демонстрация экрана. Бесплатно, для Windows, macOS и браузера.

**Первый комментарий от команды:**
> Привет! Мы делаем Mute небольшой командой. Начали для себя: после блокировки Discord наши собственные вечерние созвоны развалились, а пересаживаться на корпоративные видеозвонки не хотелось.
>
> Внутри сейчас звонки один на один, комнаты до 8 человек и текстовые чаты. Сознательно не делаем публичные серверы и роли: Mute про свою компанию, а не про сообщества на сотни человек. Проект молодой и растёт быстро: за последние полгода появились видеозвонки, демонстрация экрана и инвайт-ссылки. Нам особенно полезны сообщения о багах и о том, чего не хватает. Спрашивайте здесь или на hello@mute.ac, отвечаем сами.

---

## 5. Product Hunt (EN)

**Name:** Mute

**Tagline (≤60 chars):**
> Lightweight voice chat for gaming with friends

**Description (≤260 chars):**
> Mute is a free voice chat for gamers: 1:1 calls, rooms for up to 8, and text chats. No servers, channels, or roles to configure — just your friends. Windows and macOS apps plus a web version. Built by an indie team; works in Russia without a VPN.

**First maker comment:**
> Hi Product Hunt! We're a small team from the gaming community that lost its home when Discord got blocked in Russia in 2024. Every evening started with figuring out who could connect at all, so we built the tool we needed ourselves.
>
> Mute is intentionally minimal. There are no public servers, channels, or role systems — a friends list, unlimited 1:1 calls, voice rooms for up to 8 people, and text chats. It runs on WebRTC, stays light during gameplay, and the web version works in any browser without installing anything.
>
> It's free with no subscriptions. The project is young and moving fast — video calls, screen sharing and invite links all shipped this year — and honest feedback about what's missing helps us more than praise. Ask us anything!

---

## 6. otzyvmarketing.ru / livebusiness.ru (RU — вариант, отличный от startpack)

**Короткое описание:**
> Mute — лёгкий голосовой чат для геймеров и их компаний. Комнаты до 8 человек, звонки 1:1, текстовые чаты. Бесплатный, работает в РФ без VPN.

**Полное описание:**
> Mute (читается «мьют») решает одну задачу: быстрый голосовой созвон со своими во время игры. Приложение намеренно устроено проще Discord: публичных серверов и каналов нет, ролей и прав нет, ботов нет. Есть список друзей, звонки без ограничения по времени, голосовые комнаты до 8 участников, видеозвонки в пиксельном ретро-стиле, демонстрация экрана и чаты.
>
> Работает на Windows и macOS, а также в браузере через WebRTC. Доступ из России без VPN. Тарифов нет: сервис бесплатный. Подходит игровым компаниям из 2–8 человек; для крупных сообществ с каналами и модерацией не предназначен.

---

## 7. SaaSHub / Slant (EN)

**SaaSHub short description:**
> Free lightweight voice chat for gaming: 1:1 calls, rooms for up to 8 people, video calls, screen sharing, text chats. Windows, macOS, and web. Works in Russia without a VPN.

**Slant — ответ в вопросах «What are the best Discord alternatives?» (формат «pros»):**
> **Pro: No setup required.** Mute has no servers, channels, or roles. You register, add friends, and call — the first voice room takes under five minutes including sign-up.
>
> **Pro: Free with no paid tiers.** No subscriptions, no time limits on calls.
>
> **Pro: Works in Russia without a VPN.** One of few gaming voice chats fully accessible there since Discord was blocked.
>
> **Con: Not for large communities.** Voice rooms cap at 8 people and there are no public servers or moderation tools, so it only replaces Discord for small friend groups.

Con добавить самим — честная карточка живёт дольше и вызывает больше доверия.

---

## 8. Яндекс Бизнес (RU)

**Название:** Mute
**Категория:** Разработка программного обеспечения (или «Интернет-сервис»)
**Сайт:** https://mute.ac

**Короткое описание (для карточки):**
> Голосовой чат для игр и общения с друзьями. Бесплатно, без VPN, для Windows, macOS и браузера.

**Полное описание:**
> Mute (читается «мьют») — российский голосовой чат для геймеров, замена Discord без VPN. Звонки один на один без ограничения времени, голосовые комнаты до 8 человек, видеозвонки, демонстрация экрана, личные и групповые чаты. Работает в России без VPN. Приложения для Windows и macOS, веб-версия в любом браузере. Сервис бесплатный, без подписок. Поддержка: hello@mute.ac.

Тип организации — онлайн-сервис (без физического адреса указывается зона
обслуживания «Россия»).

---

## 9. Медиа: DTF и vc.ru (RU, от первого лица основателя)

Правило то же: без версий, без обещаний, конкурентов по имени не называем.
Цифры брать из Метрики на день публикации (ниже — на 10 сентября 2026).

**DTF, раздел «Офтоп» или «Игры». Заголовок:**
> Делаем голосовой чат без серверов и без VPN. Рассказываю, что получилось за полгода

**Тело (каркас, 400–600 слов):**
> Привет, DTF. Мы небольшой командой делаем Mute — голосовой чат для созвонов со своей компанией. Начали для себя: после блокировки Discord вечерние катки развалились, а у кого-нибудь одного связь отваливалась посреди игры, и созвон умирал.
>
> Главное решение — не копировать Discord. Серверов, каналов и ролей в Mute нет, и это не «пока не успели», а принцип: для компании из пяти человек это лишние настройки. Есть друзья, звонки один на один без лимита времени, комнаты до 8 человек, чаты, демонстрация экрана и видеозвонки со стилизацией под старый пиксельный телефон (отключается). Работает в России без VPN, открывается вкладкой браузера, приложения есть для Windows и macOS. Бесплатно.
>
> Что видим по цифрам: за первые три дня после подключения аналитики к приложению — 31 регистрация, около 6% от визитов; трафик из Google конвертирует в три раза лучше яндексовского; ChatGPT и Алиса начали сами рекомендовать нас на вопрос «чем заменить Discord». Самый читаемый материал у нас — не про продукт, а гайд про голосовой чат в Roblox: людям нужна не реклама, а ответ на вопрос.
>
> Чего нет и не будет в ближайшее время: публичных сообществ, ботов, оверлея в игре, мобильных приложений. Если вы ведёте клан на две сотни человек — это не к нам. Если созваниваетесь впятером — попробуйте, ссылка в профиле. Ругайте в комментариях, отвечаем сами.

**vc.ru, раздел «Маркетинг» или «Стартапы». Заголовок:**
> Как мы растим голосовой чат без бюджета: SEO, гайды по играм и ChatGPT как канал

**Тезисы (структура статьи на 1000–1500 слов):**
1. Точка старта: продукт, блокировка Discord, ноль бюджета на маркетинг, ~несколько часов в неделю на рост.
2. Первая волна из Яндекса и почему она сдулась: генерические запросы про «голосовой чат» несли аудиторию чат-рулеток, отказ 50%, бандит Яндекса снял позиции. Урок: сниппет, который отсеивает не своих.
3. Гайды по играм вместо лендингов: Minecraft, Roblox, CS2, Dota 2 — реальные ответы на реальные вопросы; Roblox-гайд стал второй страницей сайта и собрал кластер из ~70 запросов за две недели.
4. GEO: llms.txt, честный профиль продукта, Wikidata; результат — рекомендации в ChatGPT и рефералы с alice.yandex.ru. Что LLM поняли неправильно из-за одного слова в тексте и как это чинилось.
5. Воронка: Метрика на лендинге и в приложении, 31 регистрация за первые три дня учёта, Google конвертирует втрое лучше Яндекса, и почему.
6. Что не сработало и что дальше (десктоп 1.0, нативный клиент).

Питчи в goha.ru / esports.ru / hi-tech.mail.ru — только под инфоповод (релиз десктопа 1.0), шаблон появится вместе с релизом.
