import type { Copy } from './types';

export const en: Copy = {
  nav: { home: 'Home', education: 'Education', work: 'Work', interests: 'Interests', future: 'Next', contact: 'Contact' },
  hero: { eyebrow: 'Information Systems · KBTU · 3rd year', title: 'Building the layer', accent: 'between models and machines.', body: 'I am Adiz Ashirbekov, an Information Systems student at KBTU exploring the systems that make intelligent software reliable: data flows, model interfaces, backend services and the infrastructure beneath them.', primary: 'Explore the work', secondary: 'About the path', note: 'Open to learning, thoughtful collaboration and hard technical problems.' },
  labels: { currently: 'Currently', focus: 'Focus areas', location: 'Based in', available: 'Availability', status: 'Student · building in public', selected: 'Selected learning' },
  sections: {
    education: { kicker: '01 / foundation', title: 'Learning with a systems lens.', body: 'A growing foundation in computer science, shaped by university study and a deliberate interest in how software behaves under real constraints.' },
    work: { kicker: '02 / selected work', title: 'Small systems, careful questions.', body: 'Three projects and coursework pieces, each labelled with its real status.' },
    interests: { kicker: '03 / outside the editor', title: 'Curiosity, sport and games.', body: 'The things I read, practice and notice outside code influence how I approach technical problems.' },
    future: { kicker: '04 / direction', title: 'Toward dependable AI infrastructure.', body: 'The long-term goal is to work where machine learning meets systems engineering: making intelligent products observable, efficient and safe to operate.' },
    contact: { kicker: '05 / keep in touch', title: 'Let’s start with a good question.', body: 'For study-related conversations, thoughtful collaboration or a useful exchange, use the profile links below. No phone number or private identifiers are published here.' },
  },
  education: { university: 'Kazakh-British Technical University', degree: 'BSc Information Systems', details: '2024 – 2028 · 3rd year of study', school: 'Previous school', schoolValue: 'Binom School named after Akhmet Baitursynov', note: 'Public education details only. Grades, documents and personal identifiers stay private.' },
  projects: [
    { number: '01', title: 'Text-to-Logic Causal Engine', description: 'A bilingual (EN/RU) NLP prototype combining hand-written rules with small trained PyTorch models. It extracts cause-and-effect statements from text, builds a directed graph with polarity and negation/hedging, and answers questions with a signed, evidence-cited reasoning chain. Graph-RAG retrieval and NLI verification are not yet implemented.', tags: ['ML / NLP', 'PyTorch'], status: 'Prototype' },
    { number: '02', title: 'Human pre-miRNA Classifier & Mature miRNA Predictor', description: 'An interactive ML web app for human microRNA analysis. Classifies sequences as pre-miRNA or non-miRNA (HistGradientBoosting, ~96% accuracy as reported in the project README, 94 features, ViennaRNA structure) and predicts the active mature miRNA region via a sliding-window Random Forest. FastAPI backend, React frontend, MLflow tracking.', tags: ['ML / Bio', 'FastAPI · React'], status: 'Course project' },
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
  contact: { body: 'Reach out through the links below for study-related conversations, thoughtful collaboration or a useful exchange.', privacy: 'Privacy note: this site intentionally omits a phone number, home address, email, grades, documents, passwords and other private identifiers. Only information marked for public sharing belongs here. The only thing saved in your browser is your language choice.' },
  footer: 'Designed as an honest snapshot of a work in progress.',
  meta: { title: 'Adiz Ashirbekov — Information Systems portfolio', description: 'Portfolio of Adiz Ashirbekov, Information Systems student at KBTU: education, projects, achievements, interests and plans.' },
  ui: { av: 'Learning & collaboration', loc: 'Almaty, KZ', focus: 'ML · systems · backend', connect: 'Connect', top: 'Back to top', skip: 'Skip to content', open: 'Open menu', close: 'Close menu', nav: 'Primary navigation', lang: 'Language selector', summary: 'Profile summary', alt: 'Portrait of Adiz Ashirbekov walking through a doorway, smiling', role: 'Information Systems · KBTU' },
  achievements: { title: 'Achievements & activities', items: [{ title: 'Basketball: national champion', body: 'Won the Republic of Kazakhstan basketball championship in the 8th grade.' }, { title: 'Mind and team games', body: 'Outside study I play chess and Counter-Strike 2.' }] },
};
