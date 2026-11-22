export type Lang = 'en' | 'ru';

export const ui = {
  en: {
    title: 'Apps — Mikhail Angelov',
    description:
      'Desktop, Android and web apps: what each one does, how to open it and where to install it from.',
    brand: 'mikhail angelov',
    brandSub: 'apps',
    heroTitle: 'Small apps, each solving one problem',
    heroLead:
      'What I build and use myself: desktop tools, Android apps and web services. Open source, no telemetry, data stays with you.',
    sections: { desktop: 'Desktop', mobile: 'Mobile', web: 'Web' },
    open: 'Open',
    install: 'Install',
    copy: 'Copy',
    copied: 'Copied',
    code: 'Code',
    releases: 'Releases',
    apk: 'Download APK',
    latest: 'latest',
    footerNote:
      'Release badges are refreshed by a GitHub Action every day. Published apps are the ones with the apps topic in their repository.',
    footerRepo: 'Source of this site',
    switchLang: 'RU',
    switchLangTitle: 'Русская версия',
  },
  ru: {
    title: 'Приложения — Михаил Ангелов',
    description:
      'Десктоп, Android и веб: что делает каждое приложение, как его открыть и откуда поставить.',
    brand: 'михаил ангелов',
    brandSub: 'приложения',
    heroTitle: 'Маленькие приложения, каждое решает одну задачу',
    heroLead:
      'То, что я делаю и чем пользуюсь сам: инструменты для macOS, приложения для Android и веб-сервисы. Открытый код, без телеметрии, данные остаются у вас.',
    sections: { desktop: 'Десктоп', mobile: 'Мобильные', web: 'Веб-сервисы' },
    open: 'Открыть',
    install: 'Установить',
    copy: 'Копировать',
    copied: 'Скопировано',
    code: 'Код',
    releases: 'Релизы',
    apk: 'Скачать APK',
    latest: 'последний',
    footerNote:
      'Бейджи релизов обновляет GitHub Action раз в сутки. На сайте показываются приложения, у репозитория которых есть топик apps.',
    footerRepo: 'Исходники сайта',
    switchLang: 'EN',
    switchLangTitle: 'English version',
  },
} as const;
