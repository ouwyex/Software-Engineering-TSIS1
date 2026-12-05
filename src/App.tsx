import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  Check,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { copy, languages, type Language } from '@/content';

const STORAGE_KEY = 'language';

function readLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'kk' || saved === 'ru' || saved === 'en') return saved;
  } catch {
    // Fall back to the default language.
  }
  return 'ru';
}

function App() {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
    const set = (selector: string, value: string) => document.querySelector(selector)?.setAttribute('content', value);
    set('meta[name="description"]', t.meta.description);
    set('meta[property="og:title"]', t.meta.title);
    set('meta[property="og:description"]', t.meta.description);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be blocked; the site still works without remembering the choice.
    }
  }, [language, t.meta]);

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">{t.ui.skip}</a>
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true"><Binary size={18} strokeWidth={2.5} /></span>
          <span>adiz / systems</span>
        </a>
        <button className="mobile-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.ui.close : t.ui.open} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`header-tools ${menuOpen ? 'is-open' : ''}`}>
          <nav className="main-nav" aria-label={t.ui.nav}>
            {Object.entries(t.nav).map(([key, label]) => <a key={key} href={`#${key}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="language-switcher" role="group" aria-label={t.ui.lang}>
            {languages.map((item) => <button key={item.id} className={language === item.id ? 'active' : ''} onClick={() => changeLanguage(item.id)} type="button" aria-pressed={language === item.id}>{item.label}</button>)}
          </div>
        </div>
      </header>

      <main id="main">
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
            <img src="/portrait.jpg" alt={t.ui.alt} width="1060" height="1280" />
            <div className="portrait-overlay" />
            <div className="portrait-label"><span>Adiz Ashirbekov</span><small>{t.ui.role}</small></div>
          </div>
        </section>

        <section className="meta-strip section-wrap" aria-label={t.ui.summary}>
          <div><span>{t.labels.currently}</span><strong>{t.labels.status}</strong></div>
          <div><span>{t.labels.focus}</span><strong>{t.ui.focus}</strong></div>
          <div><span>{t.labels.location}</span><strong>{t.ui.loc}</strong></div>
          <div><span>{t.labels.available}</span><strong>{t.ui.av}</strong></div>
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
          <div className="project-grid">{t.projects.map((project) => <article className="project-card" key={project.number}><div className="project-top"><span>{project.number}</span><span className="project-status">{project.status}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
          <div className="learning-row"><p className="row-label">{t.labels.selected}</p><div className="learning-items">{t.learning.map((item) => <div className="learning-item" key={item.title}>{item.icon === 'spark' ? <Sparkles size={18} /> : item.icon === 'network' ? <Network size={18} /> : <Code2 size={18} />}<div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}</div></div>
        </section>

        <section className="content-section section-wrap interests-section" id="interests">
          <SectionIntro data={t.sections.interests} />
          <div className="interest-grid">{t.interests.map((item, index) => <article className={`interest-card interest-${index + 1}`} key={item.title}><span className="interest-number">0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
          <div className="achievements"><h3>{t.achievements.title}</h3><ul>{t.achievements.items.map((item) => <li key={item.title}><Trophy size={18} aria-hidden="true" /><div><strong>{item.title}</strong><p>{item.body}</p></div></li>)}</ul></div>
        </section>

        <section className="future-section" id="future"><div className="section-wrap future-layout"><div><p className="eyebrow light"><span className="eyebrow-dot" />{t.sections.future.kicker}</p><h2>{t.future.title}</h2><p className="future-body">{t.future.body}</p><a className="button button-light" href="#contact">{t.future.cta}<ArrowUpRight size={17} /></a></div><div className="future-list">{t.future.items.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p><Check size={17} /></div>)}</div></div></section>

        <section className="content-section section-wrap contact-section" id="contact"><SectionIntro data={t.sections.contact} /><div className="contact-layout"><div className="contact-copy"><p>{t.contact.body}</p><div className="social-links"><span>{t.ui.connect}</span><a href="https://github.com/ouwyex" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a><a href="https://www.linkedin.com/in/adiz-ashirbekov-86b84837a/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a></div></div></div><div className="privacy-footer"><ShieldCheck size={17} /><p>{t.contact.privacy}</p></div></section>
      </main>
      <footer className="site-footer section-wrap"><span>© 2026 / adiz systems</span><span>{t.footer}</span><a href="#home">{t.ui.top} <ArrowUpRight size={14} /></a></footer>
    </div>
  );
}

function SectionIntro({ data }: { data: { kicker: string; title: string; body: string } }) {
  return <div className="section-intro"><div><p className="eyebrow"><span className="eyebrow-dot" />{data.kicker}</p><h2>{data.title}</h2></div><p className="section-description">{data.body}</p></div>;
}

export default App;
