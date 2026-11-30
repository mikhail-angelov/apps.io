export type Platform = 'desktop' | 'mobile' | 'web';
export type Lang = 'en' | 'ru';

export interface Text {
  tagline: string;
  description: string;
}

export interface AppEntry {
  slug: string;
  /** Имя продукта — как в README приложения, а не имя репозитория */
  name: string;
  platform: Platform;
  repo: string;
  /** Открыть приложение (веб-сервисы) */
  url?: string;
  /** Команда установки — для десктопа в первую очередь Homebrew */
  install?: string;
  /** Миниатюра в public/shots; если нет — рисуется монограмма */
  shot?: string;
  tech: string[];
  en: Text;
  ru: Text;
}

export const platforms: Record<Platform, { en: string; ru: string; noteEn: string; noteRu: string }> = {
  desktop: {
    en: 'Desktop',
    ru: 'Десктоп',
    noteEn: 'macOS and terminal tools. Install with Homebrew or from the releases page.',
    noteRu: 'macOS и терминал. Ставятся через Homebrew или из релизов.',
  },
  mobile: {
    en: 'Mobile',
    ru: 'Мобильные',
    noteEn: 'Android apps, installed from an APK or built from source. Data stays on the device.',
    noteRu: 'Android: APK или сборка из исходников. Данные остаются на устройстве.',
  },
  web: {
    en: 'Web',
    ru: 'Веб-сервисы',
    noteEn: 'Open in a browser — nothing to install.',
    noteRu: 'Открываются по ссылке, ставить ничего не нужно.',
  },
};

const tap = 'mikhail-angelov/tap';

export const apps: AppEntry[] = [
  // ── Desktop ───────────────────────────────────────────────────────────────
  {
    slug: 'vadic',
    name: 'Vadic',
    platform: 'desktop',
    repo: 'vadic',
    install: `brew install --cask ${tap}/vadic`,
    shot: '/shots/vadic.jpg',
    tech: ['macOS', 'Swift', 'whisper.cpp'],
    en: {
      tagline: 'Dictation that never leaves your Mac',
      description:
        'Push-to-talk dictation for macOS on whisper.cpp and Metal. The model runs on-device: no network, no third-party servers.',
    },
    ru: {
      tagline: 'Диктовка, которая не уходит в облако',
      description:
        'Push-to-talk диктовка для macOS на whisper.cpp и Metal. Модель работает на устройстве: без сети и без чужих серверов.',
    },
  },
  {
    slug: 'torro',
    name: 'Torro',
    platform: 'desktop',
    repo: 'torro',
    install: `brew install --cask ${tap}/torro`,
    shot: '/shots/torro.png',
    tech: ['macOS', 'Linux', 'Go'],
    en: {
      tagline: 'BitTorrent in your terminal',
      description:
        'Download and seed from .torrent files and magnet links. Torro resumes transfers after a restart and opens .torrent files from Finder on macOS.',
    },
    ru: {
      tagline: 'BitTorrent прямо в терминале',
      description:
        'Скачивает и раздаёт файлы по magnet-ссылкам и файлам .torrent. После перезапуска Torro продолжает загрузки, а на macOS открывает .torrent из Finder.',
    },
  },
  {
    slug: 'beseda',
    name: 'Beseda',
    platform: 'desktop',
    repo: 'beseda',
    install: 'pip install beseda',
    shot: '/shots/beseda.jpg',
    tech: ['Python', 'CLI', 'STT + TTS'],
    en: {
      tagline: 'Talk to your coding agent from the terminal',
      description:
        'Voice layer over an agent session: wake word, streaming recognition and spoken replies. The session stays where it is.',
    },
    ru: {
      tagline: 'Разговор с кодинг-агентом прямо в терминале',
      description:
        'Голосовой слой поверх сессии агента: слово-активатор, потоковое распознавание и озвученный ответ. Сессия остаётся той же.',
    },
  },
  {
    slug: 'sr',
    name: 'Screen Recorder',
    platform: 'desktop',
    repo: 'sr',
    shot: '/shots/sr.jpg',
    tech: ['macOS', 'Swift', 'ScreenCaptureKit'],
    en: {
      tagline: 'Native screen recording for macOS',
      description:
        'SwiftUI recorder on ScreenCaptureKit: a window, an area or a whole display, captured by the system rather than a browser.',
    },
    ru: {
      tagline: 'Нативная запись экрана для macOS',
      description:
        'Рекордер на SwiftUI и ScreenCaptureKit: окно, область или весь экран — запись идёт средствами системы, а не браузера.',
    },
  },
  {
    slug: 'om',
    name: 'Om',
    platform: 'desktop',
    repo: 'om',
    install: `brew install --cask ${tap}/om`,
    shot: '/shots/om.jpg',
    tech: ['macOS', 'Swift', 'Markdown'],
    en: {
      tagline: 'Markdown vault native to macOS',
      description:
        'Wiki links, backlinks and search over plain Markdown files you already own. No database, no lock-in.',
    },
    ru: {
      tagline: 'Markdown-хранилище, родное для macOS',
      description:
        'Wiki-ссылки, обратные ссылки и поиск по обычным Markdown-файлам, которые уже ваши. Без базы данных и привязки к формату.',
    },
  },
  {
    slug: 'cw',
    name: 'CW Wallet',
    platform: 'desktop',
    repo: 'cw',
    install: `brew install --cask ${tap}/cw-wallet`,
    shot: '/shots/cw.jpg',
    tech: ['macOS', 'JavaScript', 'Wallet'],
    en: {
      tagline: 'Local Ethereum and USDT wallet',
      description:
        'Wallet for ETH and USDT with keys on your machine: no accounts, no telemetry, no remote signing.',
    },
    ru: {
      tagline: 'Локальный кошелёк ETH и USDT',
      description:
        'Кошелёк для ETH и USDT, ключи остаются на машине: без аккаунтов, телеметрии и удалённой подписи.',
    },
  },

  // ── Mobile ────────────────────────────────────────────────────────────────
  {
    slug: '2fa',
    name: '2FA',
    platform: 'mobile',
    repo: '2FA',
    shot: '/shots/2FA.jpg',
    tech: ['Android', 'Kotlin', 'Compose'],
    en: {
      tagline: 'Small, auditable TOTP authenticator',
      description:
        'One screen, three real dependencies, secrets that never touch the disk in the clear. Built to be read, not trusted blindly.',
    },
    ru: {
      tagline: 'Маленький проверяемый TOTP-аутентификатор',
      description:
        'Один экран, три настоящие зависимости, секреты не пишутся на диск в открытом виде. Сделан так, чтобы его можно было прочитать.',
    },
  },
  {
    slug: '2maps-and',
    name: '2Maps',
    platform: 'mobile',
    repo: '2maps-and',
    shot: '/shots/2maps-and.jpg',
    tech: ['Android', 'Kotlin', 'MapLibre'],
    en: {
      tagline: 'Offline navigation on your own maps',
      description:
        'MBTiles maps on MapLibre with on-device BRouter routing. No account, no online tiles, works without a network.',
    },
    ru: {
      tagline: 'Офлайн-навигация по своим картам',
      description:
        'Карты MBTiles на MapLibre и маршрутизация BRouter прямо на устройстве. Без аккаунта, онлайн-тайлов и сети.',
    },
  },
  {
    slug: 'tunnel-light',
    name: 'SSH Tunnel Light',
    platform: 'mobile',
    repo: 'tunnel-light',
    shot: '/shots/tunnel-light.jpg',
    tech: ['Android', 'Kotlin', 'SOCKS5'],
    en: {
      tagline: 'SSH tunnel as a SOCKS5 proxy',
      description:
        'Routes Android traffic through your SSH server. No root, no VPN account, one screen of settings.',
    },
    ru: {
      tagline: 'SSH-туннель как SOCKS5-прокси',
      description:
        'Пустит трафик Android через ваш SSH-сервер. Без root, без VPN-аккаунта, вся настройка — на одном экране.',
    },
  },
  {
    slug: 'tune',
    name: 'Tune',
    platform: 'mobile',
    repo: 'tune',
    shot: '/shots/tune.jpg',
    tech: ['Android', 'Kotlin', 'DSP'],
    en: {
      tagline: 'Guitar tuner without ads',
      description:
        'Microphone input, on-device pitch detection, plain and quiet interface. Nothing is uploaded anywhere.',
    },
    ru: {
      tagline: 'Гитарный тюнер без рекламы',
      description:
        'Вход с микрофона, определение высоты тона на устройстве и тихий интерфейс без лишнего. Ничего никуда не отправляется.',
    },
  },

  // ── Web ───────────────────────────────────────────────────────────────────
  {
    slug: 'qr',
    name: 'QR Generator',
    platform: 'web',
    repo: 'qr',
    url: 'https://qr.bconf.com',
    shot: '/shots/qr.jpg',
    tech: ['Web', 'JavaScript'],
    en: {
      tagline: 'Make and read QR codes in the browser',
      description:
        'One HTML file, no backend: generate a code, decode one from an image, export a PNG. Nothing leaves the page.',
    },
    ru: {
      tagline: 'QR-коды в браузере: создать и прочитать',
      description:
        'Один HTML-файл без бэкенда: сгенерировать код, распознать его из картинки, выгрузить PNG. Ничего не уходит со страницы.',
    },
  },
  {
    slug: 'presentation-ai-agent',
    name: 'Prez AI',
    platform: 'web',
    repo: 'presentation-ai-agent',
    url: 'https://presentation.bconf.com',
    shot: '/shots/presentation-ai-agent.jpg',
    tech: ['Web', 'Next.js', 'TypeScript'],
    en: {
      tagline: 'Presentations from a short brief',
      description:
        'AI-assisted preparation: outline, slides and speaker notes from a few sentences about the topic.',
    },
    ru: {
      tagline: 'Презентации из короткого брифа',
      description:
        'Подготовка с ИИ: план, слайды и заметки для докладчика из нескольких предложений о теме.',
    },
  },
  {
    slug: 'badge-maker',
    name: 'Badge Maker',
    platform: 'web',
    repo: 'badge-maker',
    url: 'https://mikhail-angelov.github.io/badge-maker/',
    shot: '/shots/badge-maker.jpg',
    tech: ['Web', 'Canvas', 'AI'],
    en: {
      tagline: 'Badge layouts on a local canvas',
      description:
        'Local-first editor for badge sheets: place, align and export, with an AI planning mode for the boring part.',
    },
    ru: {
      tagline: 'Макеты бейджей на локальном холсте',
      description:
        'Редактор листов с бейджами: расставить, выровнять, выгрузить — плюс режим планирования с ИИ для рутины.',
    },
  },
  {
    slug: 'poll-maker',
    name: 'Poll Maker',
    platform: 'web',
    repo: 'poll-maker',
    tech: ['Web', 'Vite', 'Tailwind'],
    en: {
      tagline: 'Small polls, shared by link',
      description:
        'Create a poll in a minute and share it with a link. No accounts, no dashboards, no analytics.',
    },
    ru: {
      tagline: 'Маленькие опросы по ссылке',
      description: 'Собрать опрос за минуту и отправить ссылкой. Без аккаунтов, панелей и аналитики.',
    },
  },
  {
    slug: 'codev',
    name: 'Codev',
    platform: 'web',
    repo: 'codev',
    shot: '/shots/codev.jpg',
    tech: ['Web', 'TypeScript', 'React'],
    en: {
      tagline: 'Interview prep without the noise',
      description:
        'Topic tracks and practice questions for software engineering interviews, built around short explanations instead of long courses.',
    },
    ru: {
      tagline: 'Подготовка к интервью без шума',
      description:
        'Темы и задачи для собеседований по разработке: короткие объяснения вместо длинных курсов.',
    },
  },
  {
    slug: 'bookAdvisor',
    name: 'Book Advisor',
    platform: 'web',
    repo: 'bookAdvisor',
    url: 'https://advisor.bconf.com',
    shot: '/shots/bookAdvisor.jpg',
    tech: ['Web', 'Next.js', 'SQLite'],
    en: {
      tagline: 'What to listen to next',
      description:
        'Audiobook recommendations by mood, length and narrator, with a personal shelf that remembers what you finished.',
    },
    ru: {
      tagline: 'Что послушать дальше',
      description:
        'Рекомендации аудиокниг по настроению, длине и чтецу, плюс личная полка с тем, что уже прослушано.',
    },
  },
  {
    slug: 'photo-doc',
    name: 'Document Photo',
    platform: 'web',
    repo: 'photo-doc',
    url: 'https://mikhail-angelov.github.io/photo-doc/',
    shot: '/shots/photo-doc.jpg',
    tech: ['Web', 'WASM', 'AI'],
    en: {
      tagline: 'Document photos without a studio',
      description:
        'Client-side formatter for passport-style photos: background removal, alignment and a print-ready sheet, all in the browser.',
    },
    ru: {
      tagline: 'Фото на документы без студии',
      description:
        'Форматирование фото на документы прямо в браузере: убрать фон, выровнять и собрать лист для печати.',
    },
  },
  {
    slug: 'excalidraw-agent',
    name: 'Excalidraw Agent',
    platform: 'web',
    repo: 'excalidraw-agent',
    shot: '/shots/excalidraw-agent.jpg',
    tech: ['Web', 'LLM', 'Excalidraw'],
    en: {
      tagline: 'Text in, editable diagram out',
      description:
        'Describe a system in plain words and get an Excalidraw scene you can move, rename and keep editing.',
    },
    ru: {
      tagline: 'Текст на входе — редактируемая схема на выходе',
      description:
        'Опишите систему словами и получите сцену Excalidraw, которую можно двигать, переименовывать и править дальше.',
    },
  },
  {
    slug: 'playground',
    name: 'Playground',
    platform: 'web',
    repo: 'playground',
    url: 'https://js2go.ru',
    shot: '/shots/playground.jpg',
    tech: ['Web', 'JavaScript'],
    en: {
      tagline: 'HTML, CSS and JS in one page',
      description:
        'Minimal CodePen-style playground with instant preview. Built as a demo of AI-assisted development, kept deliberately small.',
    },
    ru: {
      tagline: 'HTML, CSS и JS на одной странице',
      description:
        'Минимальная песочница в духе CodePen с мгновенным предпросмотром. Сделана как демо разработки с ИИ и намеренно маленькая.',
    },
  },
  {
    slug: 'easycad',
    name: 'EasyCAD',
    platform: 'web',
    repo: 'easycad',
    url: 'https://text2part.bconf.com',
    shot: '/shots/easycad.jpg',
    tech: ['Web', 'CadQuery', 'LLM'],
    en: {
      tagline: 'Describe a part, get a model',
      description:
        'Chat that builds simple 3D-printable CAD models: describe the part in words, get geometry and an STL to slice.',
    },
    ru: {
      tagline: 'Опишите деталь — получите модель',
      description:
        'Чат, который собирает простые CAD-модели под 3D-печать: описание словами, геометрия и STL для слайсера.',
    },
  },
];

export const bySlug = new Map(apps.map((a) => [a.slug, a]));
