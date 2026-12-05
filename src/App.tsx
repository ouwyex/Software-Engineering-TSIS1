import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

type Language = 'kk' | 'ru' | 'en';

type Copy = {
  nav: Record<string, string>;
  hero: { eyebrow: string; title: string; accent: string; body: string; primary: string; secondary: string; note: string };
  labels: { currently: string; focus: string; location: string; available: string; status: string; selected: string };
  sections: Record<string, { kicker: string; title: string; body: string }>;
  education: { university: string; degree: string; details: string; school: string; schoolValue: string; note: string };
  projects: Array<{ number: string; title: string; description: string; tags: string[]; status: string }>;
  learning: Array<{ title: string; body: string; icon: string }>;
  interests: Array<{ title: string; body: string }>;
  future: { title: string; body: string; items: string[]; cta: string };
  contact: { body: string; privacy: string };
  footer: string;
};

const copy: Record<Language, Copy> = {
  en: {
    nav: { home: 'Home', education: 'Education', work: 'Work', interests: 'Interests', future: 'Next', contact: 'Contact' },
    hero: { eyebrow: 'Information Systems · KBTU · 3rd year', title: 'Building the layer', accent: 'between models and machines.', body: 'I am Adiz Ashirbekov, an Information Systems student at KBTU exploring the systems that make intelligent software reliable: data flows, model interfaces, backend services and the infrastructure beneath them.', primary: 'Explore the work', secondary: 'About the path', note: 'Open to learning, thoughtful collaboration and hard technical problems.' },
    labels: { currently: 'Currently', focus: 'Focus areas', location: 'Based in', available: 'Availability', status: 'Student · building in public', selected: 'Selected learning' },
    sections: {
      education: { kicker: '01 / foundation', title: 'Learning with a systems lens.', body: 'A growing foundation in computer science, shaped by university study and a deliberate interest in how software behaves under real constraints.' },
      work: { kicker: '02 / selected work', title: 'Small systems, careful questions.', body: 'A place for projects and coursework. Each card is intentionally honest: details will be added as the work becomes ready to publish.' },
      interests: { kicker: '03 / outside the editor', title: 'Curiosity is part of the toolkit.', body: 'The things I read, practice and notice outside code influence how I approach technical problems.' },
      future: { kicker: '04 / direction', title: 'Toward dependable AI infrastructure.', body: 'The long-term goal is to work where machine learning meets systems engineering: making intelligent products observable, efficient and safe to operate.' },
      contact: { kicker: '05 / keep in touch', title: 'Let’s start with a good question.', body: 'For study-related conversations, thoughtful collaboration or a useful exchange, send a note. No phone number or private identifiers are published here.' },
    },
    education: { university: 'Kazakh-British Technical University', degree: 'BSc Information Systems', details: '2024 – 2028 · 3rd year of study', school: 'Previous school', schoolValue: 'Binom School named after Akhmet Baitursynov', note: 'Public education details only. Grades, documents and personal identifiers stay private.' },
    projects: [
      { number: '01', title: 'Text-to-Logic Causal Engine', description: 'A bilingual (EN/RU) NLP prototype combining hand-written rules with small trained PyTorch models. It extracts cause-and-effect statements from text, builds a directed graph with polarity and negation/hedging, and answers questions with a signed, evidence-cited reasoning chain. Graph-RAG retrieval and NLI verification are not yet implemented.', tags: ['ML / NLP', 'PyTorch'], status: 'Prototype' },
      { number: '02', title: 'Human pre-miRNA Classifier & Mature miRNA Predictor', description: 'An interactive ML web app for human microRNA analysis. Classifies sequences as pre-miRNA or non-miRNA (HistGradientBoosting, ~96% accuracy, 94 features, ViennaRNA structure) and predicts the active mature miRNA region via a sliding-window Random Forest. FastAPI backend, React frontend, MLflow tracking.', tags: ['ML / Bio', 'FastAPI · React'], status: 'Course project' },
      { number: '03', title: 'Online Mini-Auction System', description: 'A small classroom Flask + SQLite application for creating lots, placing bids and closing timed auctions. Includes user wallets with transaction history, lot filtering, and an optional swap-offers feature. Ships with a safe migration script that converts legacy buyer/seller roles to a unified user and preserves existing data.', tags: ['Backend', 'Flask · SQLite'], status: 'Classroom project' },
    ],
    learning: [
      { title: 'ML / NLP', body: 'Learning how representations, evaluation and language interfaces connect to usable systems.', icon: 'spark' },
      { title: 'Systems thinking', body: 'Operating systems, networks and performance questions that make abstractions feel real.', icon: 'network' },
      { title: 'Backend & tools', body: 'APIs, developer tooling and clear interfaces that help software remain understandable.', icon: 'code' },
    ],
    interests: [
      { title: 'Reading articles', body: 'I enjoy reading articles to discover new ideas, follow technology and deepen my understanding beyond coursework.' },
      { title: 'Chess', body: 'Chess helps me practice patience, planning and structured thinking one move at a time.' },
      { title: 'Counter-Strike 2', body: 'I enjoy playing CS2 as a way to develop teamwork, focus and quick decision-making.' },
    ],
    future: { title: 'The direction is clear, the details are still being built.', body: 'I want to deepen my understanding of distributed systems, model serving and the practical work around reliable AI. The next step is to turn coursework into a small, well-documented body of evidence.', items: ['Strengthen foundations in systems and algorithms', 'Study ML infrastructure and model evaluation', 'Build projects that are observable, testable and safe'], cta: 'Start a conversation' },
    contact: { body: 'Reach out through the links below for study-related conversations, thoughtful collaboration or a useful exchange.', privacy: 'Privacy note: this site intentionally omits a phone number, home address, email, grades, documents, passwords and other private identifiers. Only information marked for public sharing belongs here.' },
    footer: 'Designed as an honest snapshot of a work in progress.',
  },
  ru: {
    nav: { home: 'Главная', education: 'Образование', work: 'Работы', interests: 'Интересы', future: 'Дальше', contact: 'Контакты' },
    hero: { eyebrow: 'Информационные системы · КБТУ · 3 курс', title: 'Создаю слой', accent: 'между моделями и машинами.', body: 'Меня зовут Адиз Аширбеков, я студент КБТУ по специальности «Информационные системы». Исследую системы, которые делают интеллектуальное ПО надёжным: потоки данных, интерфейсы моделей, backend-сервисы и инфраструктуру под ними.', primary: 'Смотреть работы', secondary: 'О пути', note: 'Открыт к обучению, вдумчивому сотрудничеству и сложным техническим задачам.' },
    labels: { currently: 'Сейчас', focus: 'Фокус', location: 'Локация', available: 'Формат', status: 'Студент · развиваюсь публично', selected: 'Избранные темы' },
    sections: {
      education: { kicker: '01 / основа', title: 'Учусь смотреть на задачи системно.', body: 'Формирую базу в computer science через университетское обучение и осознанный интерес к тому, как ПО ведёт себя в реальных ограничениях.' },
      work: { kicker: '02 / выбранные работы', title: 'Небольшие системы и точные вопросы.', body: 'Здесь будут проекты и учебный опыт. Карточки намеренно честные: детали появятся, когда работы будут готовы к публикации.' },
      interests: { kicker: '03 / вне редактора', title: 'Любопытство — тоже инструмент.', body: 'То, что я читаю, практикую и замечаю вне кода, влияет на мой подход к техническим задачам.' },
      future: { kicker: '04 / направление', title: 'К надёжной AI-инфраструктуре.', body: 'В перспективе я хочу работать на стыке машинного обучения и системной разработки: делать интеллектуальные продукты наблюдаемыми, эффективными и безопасными в эксплуатации.' },
      contact: { kicker: '05 / на связи', title: 'Начнём с хорошего вопроса.', body: 'Для учебного разговора, спокойного сотрудничества или полезного обмена идеями напишите мне. Телефон и личные идентификаторы здесь не публикуются.' },
    },
    education: { university: 'Казахстанско-Британский технический университет', degree: 'BSc Информационные системы', details: '2024 – 2028 · 3 курс', school: 'Предыдущая школа', schoolValue: 'Школа-лицей «Binom» имени Ахмета Байтурсынова', note: 'Только открытая информация об образовании. Оценки, документы и личные идентификаторы остаются приватными.' },
    projects: [
      { number: '01', title: 'Text-to-Logic Causal Engine', description: 'Билингвальный (EN/RU) NLP-прототип: вручную написанные правила и небольшие обученные PyTorch-модели извлекают из текста причинно-следственные связи, строят направленный граф с полярностью и учётом отрицания/оговорок и отвечают на вопросы подписанной цепочкой рассуждений со ссылками на доказательства. Graph-RAG и NLI-верификация пока не реализованы.', tags: ['ML / NLP', 'PyTorch'], status: 'Прототип' },
      { number: '02', title: 'Human pre-miRNA Classifier & Mature miRNA Predictor', description: 'Интерактивное ML-приложение для анализа микроРНК человека. Классифицирует последовательности как pre-miRNA или не-miRNA (HistGradientBoosting, ~96% точности, 94 признака, структура ViennaRNA) и предсказывает активную зрелую miRNA скользящим окном (Random Forest). Backend на FastAPI, фронтенд на React, трекинг в MLflow.', tags: ['ML / Bio', 'FastAPI · React'], status: 'Учебный проект' },
      { number: '03', title: 'Online Mini-Auction System', description: 'Небольшой учебный проект на Flask + SQLite для создания лотов, ставок и закрытия аукционов по таймеру. Включает кошельки пользователей с историей транзакций, фильтрацию лотов и опциональную систему обмена (swap-offers). Поставляется с безопасным миграционным скриптом, который объединяет роли buyer/seller в единую роль user и сохраняет существующие данные.', tags: ['Backend', 'Flask · SQLite'], status: 'Учебный проект' },
    ],
    learning: [
      { title: 'ML / NLP', body: 'Изучаю связь представлений, оценки качества и языковых интерфейсов с полезными системами.', icon: 'spark' },
      { title: 'Системное мышление', body: 'Операционные системы, сети и вопросы производительности, которые делают абстракции осязаемыми.', icon: 'network' },
      { title: 'Backend и инструменты', body: 'API, инструменты разработчика и ясные интерфейсы, помогающие ПО оставаться понятным.', icon: 'code' },
    ],
    interests: [
      { title: 'Чтение статей', body: 'Люблю читать статьи, чтобы находить новые идеи, следить за технологиями и углублять знания за пределами учебной программы.' },
      { title: 'Шахматы', body: 'Шахматы помогают развивать терпение, планирование и структурное мышление — ход за ходом.' },
      { title: 'Counter-Strike 2', body: 'Играю в CS2 для развития командной работы, концентрации и быстрой реакции в принятии решений.' },
    ],
    future: { title: 'Направление понятно, детали ещё строятся.', body: 'Я хочу углубиться в распределённые системы, model serving и практическую сторону надёжного AI. Следующий шаг — превратить учебные задачи в небольшое, хорошо документированное портфолио доказательств.', items: ['Укрепить базу по системам и алгоритмам', 'Изучать ML-инфраструктуру и оценку моделей', 'Создавать наблюдаемые, тестируемые и безопасные проекты'], cta: 'Начать разговор' },
    contact: { body: 'Напишите через ссылки ниже для учебного разговора, спокойного сотрудничества или полезного обмена идеями.', privacy: 'Приватность: сайт намеренно не содержит телефон, домашний адрес, электронную почту, оценки, документы, пароли и другие личные идентификаторы. Здесь публикуется только информация, предназначенная для открытого доступа.' },
    footer: 'Честный снимок проекта, который продолжает развиваться.',
  },
  kk: {
    nav: { home: 'Басты бет', education: 'Білім', work: 'Жұмыстар', interests: 'Қызығушылықтар', future: 'Келесі қадам', contact: 'Байланыс' },
    hero: { eyebrow: 'Ақпараттық жүйелер · ҚБТУ · 3 курс', title: 'Модельдер мен машиналар', accent: 'арасындағы қабатты құрамын.', body: 'Менің атым Адиз Аширбеков, мен ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша оқимын. Интеллектуалды бағдарламаларды сенімді ететін жүйелерді зерттеймін: деректер ағындары, модель интерфейстері, backend-қызметтер және олардың инфрақұрылымы.', primary: 'Жұмыстарды көру', secondary: 'Жолым туралы', note: 'Үйренуге, ойластырылған ынтымақтастыққа және күрделі техникалық мәселелерге ашықпын.' },
    labels: { currently: 'Қазір', focus: 'Бағыттар', location: 'Орналасқан жері', available: 'Формат', status: 'Студент · ашық дамып келемін', selected: 'Таңдалған тақырыптар' },
    sections: {
      education: { kicker: '01 / негіз', title: 'Жүйелік көзқараспен үйренемін.', body: 'Компьютерлік ғылымдардағы білімімді университеттегі оқу және бағдарламалық жасақтаманың нақты шектеулердегі жұмысын түсінуге деген қызығушылық арқылы қалыптастырып келемін.' },
      work: { kicker: '02 / таңдалған жұмыстар', title: 'Шағын жүйелер, нақты сұрақтар.', body: 'Бұл жерде жобалар мен оқу тәжірибесі болады. Карточкалар әдейі шынайы жасалды: толық мәліметтер жұмыстар жариялауға дайын болғанда қосылады.' },
      interests: { kicker: '03 / редактордан тыс', title: 'Қызығушылық — құралдың бір бөлігі.', body: 'Кодтан тыс оқығаным, тәжірибе жасағаным және байқағаным техникалық мәселелерге көзқарасыма әсер етеді.' },
      future: { kicker: '04 / бағыт', title: 'Сенімді AI-инфрақұрылымға қарай.', body: 'Ұзақ мерзімді мақсатым — машиналық оқыту мен жүйелік инженерия түйіскен жерде жұмыс істеу: интеллектуалды өнімдерді бақыланатын, тиімді және қауіпсіз ету.' },
      contact: { kicker: '05 / байланыста болайық', title: 'Жақсы сұрақтан бастайық.', body: 'Оқу, ынтымақтастық немесе пайдалы пікір алмасу туралы сөйлесу үшін хабарлама жазыңыз. Телефон нөмірі мен жеке идентификаторлар жарияланбайды.' },
    },
    education: { university: 'Қазақстан-Британ техникалық университеті', degree: 'BSc Ақпараттық жүйелер', details: '2024 – 2028 · 3 курс', school: 'Алдыңғы мектеп', schoolValue: '«Binom» Ахмет Байтұрсынұлы атындағы мектеп', note: 'Білім туралы тек ашық ақпарат көрсетілген. Бағалар, құжаттар және жеке идентификаторлар құпия болып қалады.' },
    projects: [
      { number: '01', title: 'Text-to-Logic Causal Engine', description: 'Екі тілді (EN/RU) NLP-прототип: қолмен жазылған ережелер мен шағын оқытылған PyTorch модельдері мәтіннен себеп-салдар байланыстарын шығарады, полярлығы және терістеу/шарттылық есебімен бағытталған граф құрып, сұрақтарға дәлелдерге сілтемесі бар белгіленген ойлау тізбегімен жауап береді. Graph-RAG және NLI верификациясы әлі іске асырылмаған.', tags: ['ML / NLP', 'PyTorch'], status: 'Прототип' },
      { number: '02', title: 'Human pre-miRNA Classifier & Mature miRNA Predictor', description: 'Адам микроРНК-сын талдауға арналған интерактивті ML-қолданба. Тізбектерді pre-miRNA немесе non-miRNA ретінде жіктейді (HistGradientBoosting, ~96% дәлдік, 94 белгі, ViennaRNA құрылымы) және сырғымалы тереземен (Random Forest) белсенді ересек miRNA аймағын болжайды. Backend — FastAPI, фронтенд — React, MLflow трекингі.', tags: ['ML / Bio', 'FastAPI · React'], status: 'Оқу жобасы' },
      { number: '03', title: 'Online Mini-Auction System', description: 'Лоттарды жасау, ставкалар қою және уақытша аукциондарды жабуға арналған шағын оқу жобасы (Flask + SQLite). Пайдаланушы әмияндарын транзакция тарихымен, лоттарды сүзуді және опционалды swap-offers жүйесін қамтиды. Бар рөлдерін (buyer/seller) бірыңғай user рөліне біріктіріп, бар деректерді сақтайтын қауіпсіз миграциялық скриптпен бірге келеді.', tags: ['Backend', 'Flask · SQLite'], status: 'Оқу жобасы' },
    ],
    learning: [
      { title: 'ML / NLP', body: 'Көрсетілімдер, бағалау және тілдік интерфейстердің пайдалы жүйелермен байланысын үйреніп келемін.', icon: 'spark' },
      { title: 'Жүйелік ойлау', body: 'Абстракцияларды нақты сезінуге көмектесетін операциялық жүйелер, желілер және өнімділік сұрақтары.', icon: 'network' },
      { title: 'Backend және құралдар', body: 'Бағдарламалық жасақтаманы түсінікті сақтайтын API, әзірлеуші құралдары және анық интерфейстер.', icon: 'code' },
    ],
    interests: [
      { title: 'Мақалалар оқу', body: 'Жаңа идеялар табу, технологияларды бақылау және оқу бағдарламасынан тыс білімімді тереңдету үшін мақалалар оқығанды ұнатамын.' },
      { title: 'Шахмат', body: 'Шахмат әр жүрісті ойланып, шыдамдылықты, жоспарлауды және жүйелі ойлауды дамытуға көмектеседі.' },
      { title: 'Counter-Strike 2', body: 'CS2 ойнағанды ұнатамын: бұл командалық жұмысты, зейінді және жылдам шешім қабылдауды дамытады.' },
    ],
    future: { title: 'Бағыт анық, ал мәліметтер әлі қалыптасуда.', body: 'Мен үлестірілген жүйелерді, model serving және сенімді AI-дың практикалық қырларын тереңдеткім келеді. Келесі қадам — оқу тапсырмаларын жақсы құжатталған шағын дәлелдер жиынтығына айналдыру.', items: ['Жүйелер мен алгоритмдер негізін күшейту', 'ML-инфрақұрылымы мен модель бағалауын зерттеу', 'Бақыланатын, тексерілетін және қауіпсіз жобалар құру'], cta: 'Әңгіме бастау' },
    contact: { body: 'Оқу, ынтымақтастық немесе пайдалы пікір алмасу үшін төмендегі сілтемелер арқылы жазыңыз.', privacy: 'Құпиялылық: бұл сайтта телефон, үй мекенжайы, электрондық пошта, бағалар, құжаттар, парольдер және басқа жеке идентификаторлар әдейі жарияланбайды. Мұнда тек ашық бөлісуге арналған ақпарат болуы керек.' },
    footer: 'Дамуын жалғастырып жатқан жобаның шынайы көрінісі.',
  },
};

const languages: Array<{ id: Language; label: string }> = [
  { id: 'kk', label: 'KK' },
  { id: 'ru', label: 'RU' },
  { id: 'en', label: 'EN' },
];

function App() {
  const [language, setLanguage] = useState<Language>('ru');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${t.hero.title} — ${t.hero.accent}`;
  }, [language, t.hero.accent, t.hero.title]);

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Home">
          <span className="brand-mark"><Binary size={18} strokeWidth={2.5} /></span>
          <span>adiz / systems</span>
        </a>
        <button className="mobile-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`header-tools ${menuOpen ? 'is-open' : ''}`}>
          <nav className="main-nav" aria-label="Primary navigation">
            {Object.entries(t.nav).map(([key, label]) => <a key={key} href={`#${key}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="language-switcher" aria-label="Language selector">
            {languages.map((item) => <button key={item.id} className={language === item.id ? 'active' : ''} onClick={() => changeLanguage(item.id)} type="button" aria-pressed={language === item.id}>{item.label}</button>)}
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="eyebrow-dot" />{t.hero.eyebrow}</p>
            <h1>{t.hero.title}<br /><em>{t.hero.accent}</em></h1>
            <p className="hero-body">{t.hero.body}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">{t.hero.primary}<ArrowDownRight size={17} /></a>
              <a className="text-link" href="#education">{t.hero.secondary}<ArrowUpRight size={16} /></a>
            </div>
            <p className="hero-note"><Check size={15} />{t.hero.note}</p>
          </div>
          <div className="hero-visual portrait-visual reveal">
            <img src="/5233548402325399253.jpg" alt="Adiz Ashirbekov" />
            <div className="portrait-overlay" />
            <div className="portrait-label"><span>Adiz Ashirbekov</span><small>Information Systems · KBTU</small></div>
          </div>
        </section>

        <section className="meta-strip section-wrap" aria-label="Profile summary">
          <div><span>{t.labels.currently}</span><strong>{t.labels.status}</strong></div>
          <div><span>{t.labels.focus}</span><strong>ML · systems · backend</strong></div>
          <div><span>{t.labels.location}</span><strong>Almaty, KZ</strong></div>
          <div><span>{t.labels.available}</span><strong>{language === 'kk' ? 'Оқу және ынтымақтастық' : language === 'ru' ? 'Учёба и сотрудничество' : 'Learning & collaboration'}</strong></div>
        </section>

        <section className="content-section section-wrap" id="education">
          <SectionIntro data={t.sections.education} />
          <div className="education-layout">
            <div className="education-card feature-card"><div className="card-icon"><GraduationCap size={22} /></div><p className="card-label">{t.labels.currently}</p><h3>{t.education.university}</h3><p>{t.education.degree}</p><span className="card-line" /><small>{t.education.details}</small></div>
            <div className="education-side"><div className="mini-detail"><BookOpen size={19} /><div><span>{t.education.school}</span><strong>{t.education.schoolValue}</strong></div></div><div className="privacy-callout"><ShieldCheck size={19} /><p>{t.education.note}</p></div></div>
          </div>
        </section>

        <section className="content-section section-wrap work-section" id="work">
          <SectionIntro data={t.sections.work} />
          <div className="project-grid">{t.projects.map((project) => <article className="project-card" key={project.number}><div className="project-top"><span>{project.number}</span><span className="project-status">{project.status}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="project-arrow"><ChevronRight size={18} /></span></article>)}</div>
          <div className="learning-row"><p className="row-label">{t.labels.selected}</p><div className="learning-items">{t.learning.map((item) => <div className="learning-item" key={item.title}>{item.icon === 'spark' ? <Sparkles size={18} /> : item.icon === 'network' ? <Network size={18} /> : <Code2 size={18} />}<div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}</div></div>
        </section>

        <section className="content-section section-wrap interests-section" id="interests">
          <SectionIntro data={t.sections.interests} />
          <div className="interest-grid">{t.interests.map((item, index) => <article className={`interest-card interest-${index + 1}`} key={item.title}><span className="interest-number">0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
        </section>

        <section className="future-section" id="future"><div className="section-wrap future-layout"><div><p className="eyebrow light"><span className="eyebrow-dot" />{t.sections.future.kicker}</p><h2>{t.future.title}</h2><p className="future-body">{t.future.body}</p><a className="button button-light" href="#contact">{t.future.cta}<ArrowUpRight size={17} /></a></div><div className="future-list">{t.future.items.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p><Check size={17} /></div>)}</div></div></section>

        <section className="content-section section-wrap contact-section" id="contact"><SectionIntro data={t.sections.contact} /><div className="contact-layout"><div className="contact-copy"><p>{t.contact.body}</p><div className="social-links"><span>Connect</span><a href="https://github.com/ouwyex" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a><a href="https://www.linkedin.com/in/adiz-ashirbekov-86b84837a/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a></div></div></div><div className="privacy-footer"><ShieldCheck size={17} /><p>{t.contact.privacy}</p></div></section>
      </main>
      <footer className="site-footer section-wrap"><span>© 2026 / adiz systems</span><span>{t.footer}</span><a href="#home">Back to top <ArrowUpRight size={14} /></a></footer>
    </div>
  );
}

function SectionIntro({ data }: { data: { kicker: string; title: string; body: string } }) {
  return <div className="section-intro"><div><p className="eyebrow"><span className="eyebrow-dot" />{data.kicker}</p><h2>{data.title}</h2></div><p className="section-description">{data.body}</p></div>;
}

export default App;
