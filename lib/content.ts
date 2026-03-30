import type { LandingContent } from "@/lib/types";

const placeholderSiteUrl = "https://www.payanyway.ru/";

const repeatedAdvantageTitle = "Выстраиваем финансовые потоки любой сложности";
const repeatedAdvantageSummary =
  "Управляем маршрутизацией платежей: система выбирает, через какого эквайера провести транзакцию с учётом комиссии, процента успешных оплат и доступных способов";
const repeatedAdvantageOutcome =
  "Так платежи проходят стабильнее, а вы платите меньше за каждую транзакцию.";
const repeatedAdvantageVisual =
  "Схема потоков, где показывается, как выбирается эквайер";

export const landingContent = {
  siteConfig: {
    actions: {
      consultation: {
        label: "Консультация",
        href: "#contacts",
      },
      dashboard: {
        label: "Личный кабинет",
        href: placeholderSiteUrl,
        external: true,
      },
    },
    legal: {
      copyright: "© 2005–2026 НКО «МОНЕТА» (ООО)",
      policyLabel: "Политика обработки персональных данных",
      policyHref: placeholderSiteUrl,
    },
  },
  navigation: [
    { label: "Решения", href: "#solutions" },
    { label: "Возможности", href: "#capabilities" },
    { label: "Тарифы", href: "#tariffs" },
    { label: "Разработчикам", href: "#footer-developers" },
    { label: "Ресурсы", href: "#footer-top" },
    { label: "О компании", href: "#company" },
  ],
  hero: {
    title: "Платформа для приёма онлайн-платежей и организации сложных расчётов",
    description:
      "От готового решения для быстрого старта — к индивидуальной настройке под задачи растущего бизнеса.",
    primaryCta: {
      label: "Подключить",
      href: "#contacts",
    },
    clientLogos: new Array(6).fill("Лого клиентов"),
  },
  solutionCards: [
    {
      title: "Всё готово для старта за 1 рабочий день",
      description:
        "Все функции для приёма платежей уже встроены и активируются с помощью готовых плагинов. Вам останется лишь выбрать необходимые способы оплаты и встроить форму в свой сайт или приложение.",
      points: [
        { title: "Готовые модули для популярных CMS и CRM." },
        {
          title:
            "Помощь с подключением: сопровождаем от интеграции до первых транзакций.",
        },
      ],
      cta: {
        label: "Подключить",
        href: "#contacts",
      },
    },
    {
      title: "Нужен особый подход — соберём решение под ваши задачи",
      description:
        "Инструменты Монеты покрывают потребности 98% клиентов. Если стандартных возможностей недостаточно, адаптируем решение под ваши процессы.",
      points: [
        {
          title: "Персональное сопровождение",
          description:
            "Закрепляем менеджера, который понимает задачи вашего бизнеса. Он помогает на старте, сопровождает проект на всех этапах.",
        },
        {
          title: "Кастомизация по запросам",
          description:
            "Настраиваем обработку платежей, отчётность и другие сценарии под ваши требования.",
        },
      ],
      cta: {
        label: "Подключить",
        href: "#contacts",
      },
    },
  ],
  industryTabs: [
    {
      id: "industries",
      label: "Отрасли",
      cards: [
        {
          title: "Онлайн-магазины",
          headline:
            "Увеличивайте выручку и количество повторных покупок, сокращая число брошенных корзин",
          description:
            "Подключите приём платежей с возможностями запоминания карт и резервирования средств клиента до подтверждения получения заказа.",
        },
        {
          title: "Маркетплейсы и торговые площадки",
          headline:
            "Организуйте сложные расчёты между десятками продавцов",
          description:
            "Система распределит деньги за товары из одного заказа, удержит комиссию и проведёт массовые выплаты — вам не нужно контролировать каждую операцию вручную.",
        },
        {
          title: "Образовательные платформы и онлайн-обучение",
          headline:
            "Автоматизируйте продажи подписок и доступов к контенту",
          description:
            "Дайте возможность оплачивать дорогие курсы частями, чтобы повысить средний чек и конверсию в покупку",
        },
        {
          title: "Сервисы бронирования и путешествий",
          headline:
            "Резервируйте средства на карте гостя до заезда с возможностью автоматического возврата при отмене",
          description:
            "Принимайте платежи от клиентов через Visa и Mastercard в разных валютах без скрытых комиссий.",
        },
      ],
    },
    {
      id: "business-type",
      label: "Тип бизнеса",
      cards: [
        {
          title: "Крупный бизнес",
          headline:
            "Выстраивайте маршрутизацию, холдирование и расчёты через несколько платёжных каналов",
          description:
            "Настраиваем платёжные сценарии под высокую нагрузку, требования комплаенса и сложные цепочки внутренних расчётов.",
        },
        {
          title: "Малый и средний бизнес",
          headline:
            "Запускайте приём оплаты быстро и без сложной внутренней разработки",
          description:
            "Готовые модули и понятный личный кабинет помогают выйти в прод без перегрузки команды разработки.",
        },
        {
          title: "Самозанятые и небольшие команды",
          headline:
            "Подключайте приём платежей по понятной схеме с сопровождением на старте",
          description:
            "Подходит для тех, кому важны прозрачные тарифы, простая операционка и помощь в первых транзакциях.",
        },
        {
          title: "Онлайн-сервисы и подписки",
          headline:
            "Собирайте checkout для цифровых сценариев, рекуррентных платежей и оплат по ссылке",
          description:
            "Один платёжный стек адаптируется под продуктовые сценарии с разной логикой доступа и выставления счетов.",
        },
      ],
    },
  ],
  capabilityPrompts: [
    { label: "Принимать платежи разными способами", active: true },
    { label: "Организовать оплату в привычных каналах продаж" },
    { label: "Подключить онлайн-кассу" },
    { label: "Управлять денежными потоками" },
    { label: "Увеличить конверсию в оплату" },
    { label: "Увеличить конверсию в оплату" },
    { label: "Сэкономить на эквайринге" },
  ],
  capabilityCards: [
    {
      title: "Банковские карты",
      description:
        "Со всех основных российских и международных карт (Visa, Mastercard, МИР).",
    },
    {
      title: "Pay-методы",
      description:
        "Оплата через популярные сервисы в один клик — SberPay, AlfaPay, T-Pay.",
    },
    {
      title: "Оплата через СБП",
      description:
        "Мгновенные переводы по номеру телефона или QR-коду с минимальной комиссией.",
    },
  ],
  reliability: {
    title: "Надежность, подтвержденная цифрами",
    cta: {
      label: "Подробнее о Монете",
      href: placeholderSiteUrl,
      external: true,
    },
    stats: [
      {
        value: "20 лет",
        label: "на рынке финтеха",
        animation: {
          to: 20,
          suffix: " лет",
        },
      },
      {
        value: "13 лет",
        label: "работаем по лицензии ЦБ РФ",
        animation: {
          to: 13,
          suffix: " лет",
        },
      },
      {
        value: "20 млн",
        label: "транзакций в месяц",
        animation: {
          to: 20,
          suffix: " млн",
        },
      },
      {
        value: "10 000",
        label: "компаний-клиентов",
        animation: {
          to: 10000,
          format: "space",
        },
      },
      {
        value: "24/7",
        label: "круглосуточная техподдержка",
      },
      {
        value: "99,9%",
        label: "доступность сервиса за год",
        animation: {
          to: 99.9,
          decimals: 1,
          suffix: "%",
          format: "decimal-comma",
        },
      },
    ],
  },
  securityItems: [
    {
      id: "audit",
      title: "Регулярная проверка безопасности",
      summary:
        "Проверяем систему на уязвимости и проходим QSA-аудит. Независимые эксперты анализируют все процессы работы с данными и выдают сертификат соответствия. Это гарантирует защиту и безопасность каждой транзакции.",
    },
    {
      id: "antifraud",
      title: "Блокировка подозрительных операций",
      summary:
        "Правила антифрода отслеживают нетипичные действия и помогают останавливать рискованные платежи до подтверждения списания.",
    },
    {
      id: "3ds",
      title: "Защита платежей 3D-Secure и SecureCode",
      summary:
        "Поддерживаем дополнительные сценарии подтверждения операции, когда этого требует банк или уровень риска транзакции.",
    },
    {
      id: "pci",
      title: "Соответствие стандарту PCI DSS",
      summary:
        "Процессы и инфраструктура соответствуют требованиям к работе с чувствительными платёжными данными.",
    },
    {
      id: "encryption",
      title: "Система шифрования PKCS #1 SHA-1 с RSA",
      summary:
        "Используем дополнительные механизмы шифрования и подписи критичных данных при обмене между контурами.",
    },
  ],
  advantageCards: [
    {
      label: "Выстраивание сложных схем расчётов",
      title: repeatedAdvantageTitle,
      summary: repeatedAdvantageSummary,
      outcome: repeatedAdvantageOutcome,
      visualText: repeatedAdvantageVisual,
    },
    {
      label: "Несколько платёжных шлюзов",
      title: repeatedAdvantageTitle,
      summary: repeatedAdvantageSummary,
      outcome: repeatedAdvantageOutcome,
      visualText: repeatedAdvantageVisual,
    },
    {
      label: "Внимательный подход к каждому клиенту",
      title: repeatedAdvantageTitle,
      summary: repeatedAdvantageSummary,
      outcome: repeatedAdvantageOutcome,
      visualText: repeatedAdvantageVisual,
    },
    {
      label: "Бесплатные возвраты в 1 клик",
      title: repeatedAdvantageTitle,
      summary: repeatedAdvantageSummary,
      outcome: repeatedAdvantageOutcome,
      visualText: repeatedAdvantageVisual,
    },
  ],
  tariffs: [
    {
      title: "Банковские карты",
      rates: [
        { value: "3,4%", label: "до 1 млн ₽/мес" },
        { value: "2,7%", label: "более 1 млн ₽/мес" },
      ],
    },
    {
      title: "Система быстрых платежей",
      rates: [{ value: "0,7%" }],
      note: "0,4% Для отдельных категорий бизнеса",
    },
    {
      title: "Платёжные сервисы",
      rates: [
        { value: "3,4%", label: "до 1 млн ₽/мес" },
        { value: "2,7%", label: "более 1 млн ₽/мес" },
      ],
    },
    {
      title: "Встраиваемые кошельки",
      rates: [{ value: "0,2$" }],
      note: "для бизнеса с оборотом от 20 млн ₽/мес",
    },
  ],
  contactSection: {
    title: "Поможем подключить приём платежей для вашего бизнеса",
    description:
      "Быстрое подключение без сложной разработки. Поддержка на каждом этапе и готовые решения для запуска и роста бизнеса.",
    fields: [
      {
        id: "name",
        label: "Имя",
        type: "text",
        autoComplete: "name",
      },
      {
        id: "phone",
        label: "Номер телефона",
        type: "tel",
        autoComplete: "tel",
      },
      {
        id: "email",
        label: "Рабочая почта",
        type: "email",
        autoComplete: "email",
      },
      {
        id: "site",
        label: "Ваш сайт",
        type: "url",
        autoComplete: "url",
      },
    ],
    submitLabel: "Оставить заявку",
    consent:
      "Нажимая на эту кнопку, вы соглашаетесь с условиями обработки персональных данных",
  },
  footerTopColumns: [
    {
      id: "footer-top",
      title: "Возможности",
      links: [
        { label: "Переводы между пользователями Монеты", href: "#capabilities" },
        { label: "Массовые выплаты", href: placeholderSiteUrl, external: true },
        { label: "API", href: placeholderSiteUrl, external: true },
        { label: "Прием платежей по QR-коду", href: placeholderSiteUrl, external: true },
      ],
    },
    {
      id: "footer-business",
      title: "Тип бизнеса",
      links: [
        { label: "Крупный бизнес", href: "#industries" },
        { label: "Малый и средний бизнес", href: "#industries" },
        { label: "Самозанятым", href: placeholderSiteUrl, external: true },
      ],
    },
    {
      id: "footer-industries",
      title: "Отрасли",
      links: [
        { label: "Маркетплейсы", href: "#industries" },
        { label: "Интернет-магазины", href: "#industries" },
        { label: "МФО", href: placeholderSiteUrl, external: true },
      ],
    },
    {
      id: "footer-scenarios",
      title: "Сценарии использования",
      links: [
        { label: "Интернет-эквайринг", href: "#solutions" },
        { label: "Подключение кассы", href: placeholderSiteUrl, external: true },
        { label: "Прием платежей по ссылке", href: placeholderSiteUrl, external: true },
      ],
    },
  ],
  footerColumns: [
    {
      id: "footer-company",
      title: "О компании",
      links: [
        { label: "Карьера", href: placeholderSiteUrl, external: true },
        { label: "Контакты", href: "#contacts" },
        { label: "Документы", href: placeholderSiteUrl, external: true },
        { label: "Архивные документы", href: placeholderSiteUrl, external: true },
        { label: "Раскрытие информации", href: placeholderSiteUrl, external: true },
        { label: "Информация об НКО", href: placeholderSiteUrl, external: true },
        { label: "Информация о системе Монета", href: placeholderSiteUrl, external: true },
      ],
    },
    {
      id: "footer-account",
      title: "Личный кабинет",
      links: [
        { label: "ЛК Payanyway", href: placeholderSiteUrl, external: true },
        { label: "ЛК Монеты", href: placeholderSiteUrl, external: true },
        { label: "Самозанятые", href: placeholderSiteUrl, external: true },
        { label: "Кассы", href: placeholderSiteUrl, external: true },
      ],
    },
    {
      id: "footer-developers",
      title: "Разработчикам",
      links: [
        { label: "Платежная форма", href: placeholderSiteUrl, external: true },
        { label: "54-ФЗ", href: placeholderSiteUrl, external: true },
        {
          label: "Готовые модули для CRM, СMS, LMS",
          href: placeholderSiteUrl,
          external: true,
        },
        { label: "SDK", href: placeholderSiteUrl, external: true },
        { label: "Merchant API", href: placeholderSiteUrl, external: true },
      ],
    },
  ],
  footerContacts: [
    {
      id: "payers",
      label: "плательщикам и самозанятым",
      phone: { label: "+7 925 9000-222", href: "tel:+79259000222" },
      email: { label: "help@payanyway.ru", href: "mailto:help@payanyway.ru" },
    },
    {
      id: "projects",
      label: "интернет-проектам",
      phone: { label: "+7 495 646-58-48", href: "tel:+74956465848" },
      email: { label: "sales@payanyway.ru", href: "mailto:sales@payanyway.ru" },
    },
  ],
} satisfies LandingContent;
