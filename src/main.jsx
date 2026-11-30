import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Moon, Sun, Menu, X, Code2, Download, Send, UserRound, BriefcaseBusiness,
  CalendarDays, Users, Layers, ClipboardList, Mail, Phone,
  MapPin, Github, Linkedin, Twitter, Youtube, Eye, CloudSun, CheckSquare,
  ShoppingBag, FileText, PlaySquare, ArrowUpLeft, Sparkles, Utensils, Globe2, Calculator,
  Newspaper, Store, PanelsTopLeft, ExternalLink
} from "lucide-react";
import "./style.css";

const projects = [
  { title: "Personal Portfolio", category: "ويب", desc: "موقع شخصي للتعريف بي واستعراض مهاراتي ومشاريعي باستخدام HTML وCSS.", icon: UserRound, color: "pink", demo: "https://basmalan606-source.github.io/Project-1/", repo: "https://github.com/basmalan606-source/Project-1", tech: "HTML · CSS" },
  { title: "Food Lover Restaurant", category: "ويب", desc: "موقع مطعم يعرض قائمة الطعام والعروض والمعرض ومعلومات التواصل وحجز الطاولات.", icon: Utensils, color: "orange", demo: "https://basmalan606-source.github.io/Project-2/", repo: "https://github.com/basmalan606-source/Project-2", tech: "HTML · CSS · JavaScript" },
  { title: "CodeX – Digital Agency", category: "ويب", desc: "Landing Page لوكالة رقمية تعرض الخدمات ونماذج الأعمال ومعلومات التواصل.", icon: PanelsTopLeft, color: "purple", demo: "https://basmalan606-source.github.io/Project-3/", repo: "https://github.com/basmalan606-source/Project-3", tech: "HTML · CSS · JavaScript" },
  { title: "ShopNow E-commerce", category: "متاجر", desc: "متجر إلكتروني لعرض المنتجات والتصنيفات والبحث وسلة التسوق.", icon: ShoppingBag, color: "blue", demo: "https://basmalan606-source.github.io/Project-4/", repo: "https://github.com/basmalan606-source/Project-4", tech: "HTML · CSS · JavaScript" },
  { title: "Countries Information", category: "تطبيقات", desc: "تطبيق للبحث عن الدول وعرض المعلومات الخاصة بكل دولة.", icon: Globe2, color: "cyan", demo: "https://basmalan606-source.github.io/Project-5/", repo: "https://github.com/basmalan606-source/Project-5", tech: "JavaScript · API" },
  { title: "Age Calculator", category: "تطبيقات", desc: "تطبيق تفاعلي يبدأ بإدخال العمر لمتابعة استخدام الأداة.", icon: Calculator, color: "orange", demo: "https://basmalan606-source.github.io/Project-6/", repo: "https://github.com/basmalan606-source/Project-6", tech: "HTML · CSS · JavaScript" },
  { title: "CRUD Articles Manager", category: "تطبيقات", desc: "واجهة عربية لإضافة المقالات وتعديلها وحفظ التغييرات وإدارة المحتوى.", icon: Newspaper, color: "purple", demo: "https://basmalan606-source.github.io/Project-7/", repo: "https://github.com/basmalan606-source/Project-7", tech: "HTML · CSS · JavaScript" },
  { title: "MegaMart", category: "متاجر", desc: "واجهة متجر إلكتروني تضم أقسام المنتجات والعروض والتصنيفات وتسجيل الحساب.", icon: Store, color: "pink", demo: "https://basmalan606-source.github.io/Project-8/", repo: "https://github.com/basmalan606-source/Project-8", tech: "HTML · CSS · JavaScript" },
  { title: "Nexcent", category: "ويب", desc: "موقع تعريفي حديث لعرض الخدمات والمزايا ومعلومات الشركة.", icon: PanelsTopLeft, color: "blue", demo: "https://basmalan606-source.github.io/nexcent/", repo: "https://github.com/basmalan606-source/nexcent", tech: "HTML · CSS" }
];
const posts = [
  { title: "مراحل تطوير البرمجيات واختبارها", desc: "تعرفت على SDLC ومراحل تطوير البرمجيات، وأهم Software Testing Methods ودور Jira في متابعة المهام.", tag: "Software Engineering", icon: "⌘" },
  { title: "حل المشكلات باستخدام Data Structures", desc: "ملخص لأهم ما تعلمته عن Stack و Queue، والفرق بينهما ومتى نستخدم كل واحدة.", tag: "Data Structures", icon: "▤" },
  { title: "تقنيات تحسين حل المسائل", desc: "تطبيق أفكار Two Pointers و Sliding Window وطرق استخدام Hash Map و Hash Set للوصول إلى حلول أكثر كفاءة.", tag: "Problem Solving", icon: "⌁" }
];
const skills = [["React", 95], ["JavaScript", 90], ["HTML & CSS", 92], ["Tailwind CSS", 88], ["Git & GitHub", 85]];

function App() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("الكل");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const visibleProjects = filter === "الكل" ? projects : projects.filter(p => p.category === filter);
  const nav = [["الرئيسية", "#home"], ["عني", "#about"], ["المشاريع", "#projects"], ["تدويناتي", "#blog"], ["تواصل", "#contact"]];
  return <div className={dark ? "app dark" : "app light"}>
    <main className="portfolio">
      <header className="navbar">
        <a className="brand" href="#home">&lt;DevPortfolio/&gt;</a>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="theme-btn" aria-label="تغيير المظهر" onClick={() => setDark(!dark)}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button className="menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="القائمة">{mobileOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero section" id="home">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> أهلاً، مرحباً بك</span>
          <h1>بسملة ناصر سيد يوسف <i></i></h1>
          <h2>Computer Science Student</h2>
          <p>طالبة في كلية الحاسبات والذكاء الاصطناعي بجامعة المنيا الأهلية، مهتمة بتطوير واجهات الويب وبناء تطبيقات حديثة باستخدام React وتقنيات الويب.</p>
          <div className="hero-buttons">
            <a className="btn primary" href="#contact">تواصل معي <Send size={15} /></a>
            <a className="btn outline" href="/cv.pdf" download>تحميل السيرة الذاتية <Download size={15} /></a>
          </div>
        </div>
        <div className="hero-art">
          <div className="glow"></div>
          <div className="laptop"><div className="screen"><span className="react-mark">⚛</span></div><div className="base"></div></div>
          <div className="code-float">&lt;/&gt;</div><div className="mug">&lt;/&gt;</div>
          <div className="books"><b></b><b></b><b></b></div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="skills-card">
          {skills.map(([name, value]) => <div className="skill" key={name}><div className="skill-meta"><b>{name}</b><span>{value}%</span></div><div className="track"><span style={{ width: value + "%" }}></span></div></div>)}
        </div>
        <div className="about-copy">
          <span className="section-kicker"><UserRound size={15} /> عني</span>
          <h2>نبذة مختصرة</h2>
          <p>أنا بسملة ناصر سيد يوسف، طالبة بكلية الحاسبات والذكاء الاصطناعي في جامعة المنيا الأهلية، ومهتمة بمجال Software Engineering وتطوير الويب. أعمل على تطوير مهاراتي في HTML وCSS وJavaScript وReact، وأحب تحويل الأفكار إلى مواقع وتطبيقات عملية مع الاهتمام بتجربة المستخدم وتنظيم الكود. كما أحرص على التعلم المستمر وتطبيق ما أتعلمه من خلال المشاريع والتدريب وحل مسائل البرمجة.</p>
          <div className="stats">
            <div><CalendarDays /><strong>CS</strong><small>طالبة حاسبات</small></div>
            <div><BriefcaseBusiness /><strong>9</strong><small>مشاريع منشورة</small></div>
            <div><Users /><strong>2026</strong><small>تدريب وتعلّم مستمر</small></div>
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading"><div><span className="section-kicker"><Layers size={15} /> معرض أعمالي</span><h2>أبرز المشاريع</h2><p>مجموعة من المشاريع والتطبيقات التي نفذتها باستخدام تقنيات تطوير الويب.</p></div></div>
        <div className="filters">{["الكل", "ويب", "متاجر", "تطبيقات"].map(x => <button className={filter === x ? "active" : ""} onClick={() => setFilter(x)} key={x}>{x}</button>)}</div>
        <div className="project-grid">{visibleProjects.map((p, i) => { const Icon = p.icon; return <article className="project-card" key={p.title}><div className={"project-art " + p.color}><Icon size={39} strokeWidth={1.7} /><span className="project-number">0{i + 1}</span></div><div className="project-info"><h3>{p.title}</h3><p>{p.desc}</p><small className="project-tech">{p.tech}</small><div className="project-links"><a href={p.repo} target="_blank" rel="noreferrer"><Github size={15} /> الكود</a><a href={p.demo} target="_blank" rel="noreferrer">معاينة <ExternalLink size={14} /></a></div></div></article> })}</div>
      </section>

      <section className="blog section" id="blog">
        <div className="section-heading"><div><span className="section-kicker"><ClipboardList size={15} /> من رحلة تعلّمي</span><h2>أحدث المقالات</h2><p>موضوعات ومفاهيم تقنية تعلمتها خلال الدراسة والتدريب، وأشارك هنا خلاصة أهم ما استفدته منها.</p></div></div>
        <div className="blog-grid">{posts.map((p, i) => <article className="post" key={p.title}><div className={"post-icon post-" + i}>{p.icon}</div><div className="post-copy"><h3>{p.title}</h3><p>{p.desc}</p><small>{p.tag}</small></div><ArrowUpLeft className="post-arrow" size={18} /></article>)}</div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy"><span className="section-kicker"><Send size={14} /> لنتواصل معاً</span><h2>لديك مشروع؟</h2><p>لا تتردد في التواصل معي لمناقشة أفكارك وتحويلها إلى واقع.</p>
          <div className="contact-details"><a href="mailto:basmalan606@gmail.com"><Mail /><span>basmalan606@gmail.com</span></a><a href="tel:01069009645"><Phone /><span>01069009645</span></a><div><MapPin /><span>Minya, New Minya, Egypt</span></div><a href="https://github.com/basmalan606-source" target="_blank" rel="noreferrer"><Github /><span>github.com/basmalan606-source</span></a></div>
        </div>
        <form className="contact-form" onSubmit={e => { e.preventDefault(); setSent(true); }}><div className="form-row"><input required placeholder="الاسم" /><input required type="email" placeholder="البريد الإلكتروني" /></div><textarea required placeholder="رسالتك"></textarea><button className="btn primary" type="submit">{sent ? "تم إرسال رسالتك" : "إرسال الرسالة"} <Send size={15} /></button></form>
      </section>
      <footer><a className="brand" href="#home">&lt;DevPortfolio/&gt;</a><span>© 2026 بسملة ناصر سيد يوسف. جميع الحقوق محفوظة.</span><div className="socials"><a href="https://github.com/basmalan606-source" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="mailto:basmalan606@gmail.com" aria-label="Email"><Mail /></a></div></footer>
    </main>
  </div>;
}
createRoot(document.getElementById("root")).render(<App />);