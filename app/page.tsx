const services = [
  'Сайты',
  'Приложения',
  'Софты',
  'Telegram-боты',
  'Парсеры',
  'Работа с API',
];

const signals = [
  { value: '24/7', label: 'на связи' },
  { value: '100%', label: 'custom' },
  { value: 'API', label: 'first' },
];

const stack = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'Bots',
  'Parsing',
];

function CatBackdrop() {
  return (
    <div className="catBackdrop" aria-hidden="true">
      <svg viewBox="0 0 900 700" className="catSvg" role="presentation">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7d27d" />
            <stop offset="45%" stopColor="#ff7ad9" />
            <stop offset="100%" stopColor="#7f6bff" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M90 500 C180 470 250 410 290 330 C320 270 330 210 338 142 C346 80 370 58 409 75 C439 88 452 122 452 166 C452 192 468 210 493 218 C512 224 534 223 552 218 C580 211 596 193 600 166 C603 126 615 90 647 76 C689 58 713 82 722 140 C730 202 740 262 772 325 C805 390 867 460 920 493"
          className="catStroke catStrokeGlow"
        />
        <path
          d="M90 500 C180 470 250 410 290 330 C320 270 330 210 338 142 C346 80 370 58 409 75 C439 88 452 122 452 166 C452 192 468 210 493 218 C512 224 534 223 552 218 C580 211 596 193 600 166 C603 126 615 90 647 76 C689 58 713 82 722 140 C730 202 740 262 772 325 C805 390 867 460 920 493"
          className="catStroke"
        />

        <path
          d="M332 160 L262 84 L280 184"
          className="catStroke"
        />
        <path
          d="M620 160 L688 82 L676 184"
          className="catStroke"
        />
        <path
          d="M398 296 C370 330 350 360 338 396 C327 429 326 460 337 492"
          className="catStroke"
        />
        <path
          d="M560 296 C590 330 610 360 622 396 C633 429 634 460 623 492"
          className="catStroke"
        />

        <path
          d="M130 558 L190 520 L250 536 L330 470 L410 512 L500 430 L580 460 L650 396 L740 426 L820 360"
          className="graphLine graphLineGlow"
        />
        <path
          d="M130 558 L190 520 L250 536 L330 470 L410 512 L500 430 L580 460 L650 396 L740 426 L820 360"
          className="graphLine"
        />

        <circle cx="190" cy="520" r="9" className="graphDot" />
        <circle cx="330" cy="470" r="9" className="graphDot" />
        <circle cx="500" cy="430" r="9" className="graphDot" />
        <circle cx="650" cy="396" r="9" className="graphDot" />
        <circle cx="820" cy="360" r="9" className="graphDot" />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <main className="pageShell">
      <div className="bgGrid" aria-hidden="true" />
      <div className="bgOrbs" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <CatBackdrop />

      <section className="hero">
        <div className="topRow">
          <div className="brandMark">BM</div>
          <a className="ghostLink" href="https://t.me/bel_monarh" target="_blank" rel="noreferrer">
            @bel_monarh
          </a>
        </div>

        <div className="heroGrid">
          <div className="copyBlock">
            <p className="eyebrow">Premium digital craft</p>
            <h1>
              Делаю <span>дорогие</span> цифровые продукты,
              <br />
              которые выглядят как бренд, а работают как система.
            </h1>
            <p className="lead">
              Сайты, приложения, софты, Telegram-боты, парсеры и интеграции с API.
              Без шаблонной мишуры — только чистый дизайн, мощная подача и быстрая
              реализация.
            </p>

            <div className="ctaRow">
              <a className="primaryBtn" href="https://t.me/bel_monarh" target="_blank" rel="noreferrer">
                Написать в Telegram
              </a>
              <a className="secondaryBtn" href="#services">
                Смотреть услуги
              </a>
            </div>

            <div className="signals">
              {signals.map((item) => (
                <div className="signalCard" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="featurePanel">
            <div className="panelGlow" />
            <div className="panelHeader">
              <span>Execution mode</span>
              <span>premium / sharp / fast</span>
            </div>
            <div className="serviceChipWrap">
              {services.map((service, index) => (
                <span className="serviceChip" key={service} style={{ animationDelay: `${index * 0.08}s` }}>
                  {service}
                </span>
              ))}
            </div>
            <div className="codeCard">
              <div className="codeTop">
                <span />
                <span />
                <span />
              </div>
              <pre>
{`// build without noise
create_brand_level_ui({
  systems: ['web', 'app', 'bot'],
  focus: 'profit + elegance',
  delivery: 'clean, fast, scalable'
})`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Технологии">
        <div className="tickerTrack">
          {stack.concat(stack).map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </section>

      <section className="servicesSection" id="services">
        <div className="sectionHead">
          <p className="eyebrow">What I do</p>
          <h2>Полный стек задач под один сильный визуальный и технический результат.</h2>
        </div>

        <div className="cardsGrid">
          <article className="serviceCard">
            <h3>Разработка сайтов</h3>
            <p>
              Лендинги, bio-site, корпоративные страницы и презентационные сайты с
              акцентом на дорогую подачу и конверсию.
            </p>
          </article>
          <article className="serviceCard">
            <h3>Приложения и софты</h3>
            <p>
              Утилиты, панели, интерфейсы, внутренние продукты и кастомные решения под
              задачу, а не ради галочки.
            </p>
          </article>
          <article className="serviceCard">
            <h3>Telegram-боты</h3>
            <p>
              Автоматизация, личные кабинеты, уведомления, продажи, обработка заявок и
              сценарии под Telegram.
            </p>
          </article>
          <article className="serviceCard">
            <h3>Парсеры</h3>
            <p>
              Сбор и структурирование данных, мониторинг, регулярные выгрузки и
              аккуратная обработка источников.
            </p>
          </article>
          <article className="serviceCard wide">
            <h3>Работа с API</h3>
            <p>
              Интеграции с внешними сервисами, связка систем, авторизация, webhooks,
              обмен данными и автоматизация процессов.
            </p>
          </article>
        </div>
      </section>

      <section className="bottomBand">
        <div className="bandLeft">
          <p className="eyebrow">Contact</p>
          <h2>Если нужен не просто код, а продукт с сильным лицом — пиши.</h2>
        </div>
        <a className="primaryBtn large" href="https://t.me/bel_monarh" target="_blank" rel="noreferrer">
          @bel_monarh
        </a>
      </section>
    </main>
  );
}
