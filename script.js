:root {
  --bg: #f6f0ee;
  --surface: #ffffff;
  --surface-alt: #ece4e1;
  --ink: #31323c;
  --muted: #6f6764;
  --line: #e3dad6;
  --accent: #fa3304;
  --accent-warm: #c9572c;
  --accent-soft: rgba(250, 51, 4, 0.09);
  --radius: 16px;
  --shadow: 0 12px 30px -14px rgba(49, 50, 60, 0.12);
}

[data-theme="dark"] {
  --bg: #121318;
  --surface: #1b1d24;
  --surface-alt: #242731;
  --ink: #f6f0ee;
  --muted: #b3b7c6;
  --line: #2c2f3b;
  --accent: #fa3304;
  --accent-warm: #e06436;
  --accent-soft: rgba(250, 51, 4, 0.16);
  --shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.5);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Cairo', sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.7;
  transition: background 0.25s ease, color 0.25s ease;
}

html[lang="en"] body {
  font-family: 'Inter', sans-serif;
  line-height: 1.6;
}

.container {
  width: min(1160px, 92%);
  margin-inline: auto;
}

.section-pad {
  padding-block: 4rem;
}

/* الشريط العلوي */
.topbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}

.nav-wrap {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-size: 1.45rem;
  font-weight: 900;
  color: var(--ink);
  text-decoration: none;
}

.brand .dot {
  color: var(--accent);
}

.nav-links {
  display: flex;
  gap: 1.6rem;
}

.nav-links a {
  text-decoration: none;
  color: var(--muted);
  font-weight: 700;
  font-size: 0.93rem;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--accent);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.ctrl-btn {
  height: 38px;
  padding-inline: 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-family: inherit;
  font-weight: 800;
  font-size: 0.85rem;
  cursor: pointer;
  transition: 0.2s;
}

.ctrl-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.nav-cta {
  padding: 0.52rem 1.15rem;
}

/* القسم الرئيسي */
.hero-grid {
  padding-block: 4.2rem 2.6rem;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 2.5rem;
  align-items: center;
}

.badge-pill {
  display: inline-block;
  background: var(--accent-soft);
  color: var(--accent);
  padding: 0.34rem 0.9rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 800;
  margin-bottom: 1.1rem;
}

.hero-text h1 {
  font-size: clamp(1.9rem, 3.7vw, 2.75rem);
  font-weight: 900;
  line-height: 1.28;
  margin-bottom: 1.1rem;
}

.hero-text h1 span {
  color: var(--accent);
}

.hero-text p {
  color: var(--muted);
  font-size: 1.04rem;
  margin-bottom: 1.75rem;
  max-width: 58ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 2rem;
}

.btn-accent,
.btn-outline {
  padding: 0.76rem 1.55rem;
  border-radius: 11px;
  font-family: inherit;
  font-weight: 700;
  font-size: 0.93rem;
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
  transition: 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-accent {
  background: var(--accent);
  color: #fff;
}

.btn-accent:hover {
  background: var(--accent-warm);
}

.btn-outline {
  background: var(--surface);
  color: var(--ink);
  border-color: var(--line);
}

.btn-outline:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.hero-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}

.hero-metrics strong {
  display: block;
  font-size: 1.35rem;
  font-weight: 900;
  color: var(--ink);
}

.hero-metrics span {
  font-size: 0.82rem;
  color: var(--muted);
  font-weight: 600;
}

.hero-visual-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.75rem;
  box-shadow: var(--shadow);
}

.card-top-tag {
  font-size: 0.86rem;
  font-weight: 800;
  color: var(--accent);
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--line);
  margin-bottom: 1rem;
}

.stack-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.stack-list li strong {
  display: block;
  font-size: 0.95rem;
  margin-bottom: 0.15rem;
}

.stack-list li span {
  font-size: 0.84rem;
  color: var(--muted);
}

/* نبذة والمهارات */
.about-box {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 2.2rem;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 2rem;
  align-items: center;
  box-shadow: var(--shadow);
}

.sec-kicker {
  display: block;
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--accent);
  margin-bottom: 0.3rem;
}

.about-box h2,
.sec-head h2 {
  font-size: 1.85rem;
  font-weight: 900;
}

.about-box p {
  color: var(--muted);
  font-size: 0.98rem;
}

.sec-head {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 2.3rem;
}

.sec-head p {
  color: var(--muted);
  margin-top: 0.4rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.4rem;
}

.skill-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.7rem;
  box-shadow: var(--shadow);
}

.skill-card h3 {
  font-size: 1.12rem;
  margin-bottom: 0.45rem;
}

.skill-card p {
  color: var(--muted);
  font-size: 0.9rem;
}

/* تصفية ومشاريع */
.filter-bar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 2.2rem;
}

.filter-btn {
  background: var(--surface);
  border: 1px solid var(--line);
  color: var(--muted);
  padding: 0.48rem 1.2rem;
  border-radius: 999px;
  font-family: inherit;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: 0.2s;
}

.filter-btn.active,
.filter-btn:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.6rem;
}

.project-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}

.project-thumb {
  position: relative;
  height: 215px;
  background: var(--surface-alt);
  overflow: hidden;
  cursor: pointer;
}

.project-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.project-card:hover .project-thumb img {
  transform: scale(1.04);
}

.thumb-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  color: #fff;
  font-weight: 800;
  padding: 1rem;
  text-align: center;
}

.tone-web { background: linear-gradient(135deg, #31323c, #0f766e); }
.tone-brand { background: linear-gradient(135deg, #31323c, #fa3304); }
.tone-trophy { background: linear-gradient(135deg, #31323c, #c9572c); }
.tone-rollup { background: linear-gradient(135deg, #31323c, #1d4ed8); }

.cat-tag {
  position: absolute;
  top: 0.85rem;
  inset-inline-start: 0.85rem;
  background: rgba(49, 50, 60, 0.82);
  backdrop-filter: blur(6px);
  color: #fff;
  font-size: 0.76rem;
  padding: 0.24rem 0.72rem;
  border-radius: 999px;
  font-weight: 700;
}

.project-body {
  padding: 1.4rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.project-body h3 {
  font-size: 1.15rem;
  margin-bottom: 0.4rem;
}

.project-body p {
  color: var(--muted);
  font-size: 0.9rem;
  margin-bottom: 1.1rem;
}

.project-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--line);
  padding-top: 0.85rem;
}

.detail-btn {
  background: none;
  border: none;
  color: var(--accent);
  font-family: inherit;
  font-weight: 800;
  font-size: 0.88rem;
  cursor: pointer;
}

.detail-btn:hover {
  text-decoration: underline;
}

.ext-link {
  font-size: 0.84rem;
  color: var(--muted);
  text-decoration: none;
  font-weight: 700;
}

.ext-link:hover {
  color: var(--ink);
}

/* التواصل والأيقونات */
.contact-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 2.5rem;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 2.4rem;
  box-shadow: var(--shadow);
}

.contact-info h2 {
  font-size: 1.65rem;
  font-weight: 900;
  margin-bottom: 0.6rem;
}

.contact-info p {
  color: var(--muted);
  margin-bottom: 1.3rem;
}

.contact-meta {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  font-weight: 700;
  font-size: 0.92rem;
}

.ui-icon {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  color: var(--accent);
  transition: transform 0.2s ease, color 0.2s ease;
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.social-block {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}

.social-label {
  display: block;
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--muted);
  margin-bottom: 0.75rem;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.social-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.48rem 0.92rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 700;
  transition: 0.2s;
}

.social-chip:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}

.social-chip:hover .ui-icon {
  transform: scale(1.08);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.field label {
  font-size: 0.86rem;
  font-weight: 700;
}

.field input,
.field select,
.field textarea {
  padding: 0.72rem 0.95rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  font-family: inherit;
  font-size: 0.93rem;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--accent);
}

.submit-btn {
  width: 100%;
}

.feedback-msg {
  font-size: 0.9rem;
  color: var(--accent);
  font-weight: 700;
}

/* الفوتر */
.site-footer {
  border-top: 1px solid var(--line);
  padding-block: 2rem;
  color: var(--muted);
  font-size: 0.9rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.footer-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 1.15rem;
}

.footer-socials a {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--muted);
  text-decoration: none;
  font-weight: 700;
  font-size: 0.88rem;
  transition: color 0.2s;
}

.footer-socials a .ui-icon {
  width: 15px;
  height: 15px;
  color: currentColor;
}

.footer-socials a:hover {
  color: var(--accent);
}

/* النافذة المنبثقة */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(18, 19, 24, 0.78);
  backdrop-filter: blur(5px);
  display: none;
  place-items: center;
  padding: 1rem;
  z
