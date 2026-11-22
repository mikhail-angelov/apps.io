export type Platform = 'desktop' | 'mobile' | 'web';

export interface AppEntry {
  slug: string;
  name: string;
  platform: Platform;
  /** Короткий слоган — одна строка, без точки в конце */
  tagline: string;
  description: string;
  repo: string;
  homepage?: string;
  install?: string;
  tech: string[];
  /** Показывать первой в своём разделе */
  featured?: boolean;
}

export const platforms: Record<Platform, { title: string; short: string; note: string }> = {
  desktop: {
    title: 'Десктоп',
    short: 'Desktop',
    note: 'Приложения для macOS и терминала: ставятся на машину, работают без сервера.',
  },
  mobile: {
    title: 'Мобильные',
    short: 'Mobile',
    note: 'Android: ставится из APK или собирается из исходников, данные остаются на устройстве.',
  },
  web: {
    title: 'Веб-сервисы',
    short: 'Web',
    note: 'Открываются по ссылке, ничего устанавливать не нужно.',
  },
};

export const apps: AppEntry[] = [
  // ── Desktop ───────────────────────────────────────────────────────────────
  {
    slug: 'vadic',
    name: 'vadic',
    platform: 'desktop',
    tagline: 'Диктовка, которая не уходит в облако',
    description:
      'Push-to-talk диктовка для macOS на whisper.cpp и Metal. Модель работает локально: речь распознаётся на устройстве, без сети и без чужих серверов.',
    repo: 'vadic',
    tech: ['macOS', 'Swift', 'whisper.cpp'],
    featured: true,
  },
  {
    slug: 'beseda',
    name: 'beseda',
    platform: 'desktop',
    tagline: 'Разговор с кодинг-агентом прямо в терминале',
    description:
      'Голосовой интерфейс к агенту: слово-активатор, потоковое распознавание и синтез ответа. Руки остаются на клавиатуре, сессия — та же.',
    repo: 'beseda',
    tech: ['CLI', 'Python', 'STT + TTS'],
    featured: true,
  },
  {
    slug: 'sr',
    name: 'sr',
    platform: 'desktop',
    tagline: 'Запись экрана без лишних окон',
    description:
      'Нативный рекордер для macOS на SwiftUI и ScreenCaptureKit: захват экрана и звука с выбором области, без облака и аккаунтов.',
    repo: 'sr',
    tech: ['macOS', 'Swift', 'ScreenCaptureKit'],
  },
  {
    slug: 'om',
    name: 'om',
    platform: 'desktop',
    tagline: 'Markdown-хранилище, родное для macOS',
    description:
      'Заметки в стиле Obsidian, но нативно для macOS: wiki-ссылки, обычные файлы на диске, никакой синхронизации через чужой сервер.',
    repo: 'om',
    tech: ['macOS', 'Swift', 'Markdown'],
  },
  {
    slug: 'cw',
    name: 'cw',
    platform: 'desktop',
    tagline: 'Кошелёк USDT и ETH в терминале',
    description:
      'CLI-кошелёк для Ethereum и USDT: адреса, балансы и переводы из командной строки. Ключи остаются у вас, без веб-кабинета.',
    repo: 'cw',
    tech: ['CLI', 'JavaScript', 'Ethereum'],
  },

  // ── Mobile ────────────────────────────────────────────────────────────────
  {
    slug: '2fa',
    name: 'Anabtar',
    platform: 'mobile',
    tagline: 'Аутентификатор, который можно прочитать целиком',
    description:
      'TOTP-аутентификатор для Android на Kotlin: маленькая кодовая база, которую реально проверить глазами, шифрование секретов и никакой телеметрии.',
    repo: '2FA',
    tech: ['Android', 'Kotlin', 'TOTP'],
    featured: true,
  },
  {
    slug: '2maps-and',
    name: '2maps',
    platform: 'mobile',
    tagline: 'Офлайн-карты, которые не просят интернет',
    description:
      'Навигатор для Android на MBTiles и MapLibre: карты лежат на устройстве, маршрут строится без сети. Данные не покидают телефон.',
    repo: '2maps-and',
    tech: ['Android', 'Kotlin', 'MapLibre'],
    featured: true,
  },
  {
    slug: 'tunnel-light',
    name: 'tunnel-light',
    platform: 'mobile',
    tagline: 'Весь трафик — через ваш SSH-сервер',
    description:
      'Лёгкий SOCKS5-туннель поверх SSH для Android: без VPN-провайдеров и аккаунтов, работает в сотовой сети, поднимается одним нажатием.',
    repo: 'tunnel-light',
    tech: ['Android', 'Kotlin', 'SSH', 'SOCKS5'],
  },
  {
    slug: 'tune',
    name: 'tune',
    platform: 'mobile',
    tagline: 'Гитарный тюнер без рекламы',
    description:
      'Тюнер для Android: определяет ноту по звуку с микрофона, показывает отклонение в центах и не требует подписки.',
    repo: 'tune',
    tech: ['Android', 'Kotlin', 'Audio'],
  },

  // ── Web ───────────────────────────────────────────────────────────────────
  {
    slug: 'qr',
    name: 'qr',
    platform: 'web',
    tagline: 'QR-код за один шаг, без установки',
    description:
      'Генерация и распознавание QR прямо в браузере: один HTML-файл, ни сборки, ни бэкенда. Работает и на телефоне, и на десктопе.',
    repo: 'qr',
    homepage: 'https://qr.bconf.com',
    tech: ['Web', 'без бэкенда'],
    featured: true,
  },
  {
    slug: 'presentation-ai-agent',
    name: 'presentation',
    platform: 'web',
    tagline: 'Презентация из черновика',
    description:
      'Сервис подготовки презентаций: собирает структуру, тексты и слайды из вашего материала, оставляя правки за вами.',
    repo: 'presentation-ai-agent',
    homepage: 'https://presentation.bconf.com',
    tech: ['Web', 'TypeScript', 'AI'],
    featured: true,
  },
  {
    slug: 'badge-maker',
    name: 'badge-maker',
    platform: 'web',
    tagline: 'Бейджи и таблички в браузере',
    description:
      'Редактор макетов бейджей на канвасе с локальным хранением: раскладка, текст, экспорт — без отправки макетов на сервер.',
    repo: 'badge-maker',
    tech: ['Web', 'Canvas', 'local-first'],
  },
  {
    slug: 'poll-maker',
    name: 'poll-maker',
    platform: 'web',
    tagline: 'Опрос, которым можно поделиться ссылкой',
    description:
      'Небольшой сервис опросов: собрать вопросы, получить ссылку, увидеть результаты. Без аккаунтов и рассылок.',
    repo: 'poll-maker',
    tech: ['Web', 'TypeScript'],
  },
  {
    slug: 'codev',
    name: 'codev',
    platform: 'web',
    tagline: 'Подготовка к техническим собеседованиям',
    description:
      'Веб-приложение для тренировки перед интервью: задачи, разборы и практика в одном месте.',
    repo: 'codev',
    tech: ['Web', 'TypeScript'],
  },
  {
    slug: 'bookAdvisor',
    name: 'bookAdvisor',
    platform: 'web',
    tagline: 'Что послушать дальше',
    description:
      'Рекомендации аудиокниг: подбор по вкусу и истории прослушивания, без бесконечной ленты и рекламных вставок.',
    repo: 'bookAdvisor',
    tech: ['Web', 'Next.js', 'SQLite'],
  },
  {
    slug: 'photo-doc',
    name: 'photo-doc',
    platform: 'web',
    tagline: 'Фото документов — в аккуратный вид',
    description:
      'Форматирование фотографий документов прямо в браузере: фон, кадрирование, выравнивание. Обработка на клиенте, файлы никуда не уходят.',
    repo: 'photo-doc',
    tech: ['Web', 'TypeScript', 'on-device'],
  },
  {
    slug: 'excalidraw-agent',
    name: 'excalidraw-agent',
    platform: 'web',
    tagline: 'Диаграмма из текстового описания',
    description:
      'Агент, который превращает описание словами в диаграмму Excalidraw: узлы, связи и раскладка собираются автоматически.',
    repo: 'excalidraw-agent',
    tech: ['Web', 'TypeScript', 'AI'],
  },
  {
    slug: 'playground',
    name: 'playground',
    platform: 'web',
    tagline: 'Песочница для кода в один клик',
    description:
      'Минимальная CodePen-подобная песочница: HTML, CSS и JS в одном окне с мгновенным результатом.',
    repo: 'playground',
    tech: ['Web', 'TypeScript'],
  },
  {
    slug: 'easycad',
    name: 'easycad',
    platform: 'web',
    tagline: '3D-модель из разговора',
    description:
      'Чат, который собирает простые 3D-модели для печати: описали деталь словами — получили CAD-файл.',
    repo: 'easycad',
    tech: ['Web', 'Python', 'CAD'],
  },
];
