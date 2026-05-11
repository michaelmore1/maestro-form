import { useState } from "react";

const T = {
  ru: {
    dir: "ltr",
    title: "MAESTRO",
    subtitle: "Заявка на сотрудничество",
    steps: ["О вас", "Проект", "Итог"],
    nameLabel: "Имя и фамилия",
    namePh: "Иван Иванов",
    phoneLabel: "Телефон",
    phonePh: "052-0000000",
    bizLabel: "Тип бизнеса",
    bizTypes: ["ИП (עוסק מורשה/פטור)", "ООО (חברה בע\"מ)", "Фрилансер", "Только запускаюсь"],
    servicesLabel: "Что вас интересует",
    servicesHint: "Можно выбрать несколько",
    services: [
      { id: "web",     label: "Сайт / Лендинг" },
      { id: "smm",     label: "Ведение соцсетей" },
      { id: "ads",     label: "Реклама (Meta / Google)" },
      { id: "brand",   label: "Брендинг" },
      { id: "video",   label: "Видео / Фото" },
      { id: "bot",     label: "Автоматизация / Бот" },
      { id: "seo",     label: "SEO" },
      { id: "partner", label: "Партнёрство" },
      { id: "hybrid",  label: "Гибридный формат" },
    ],
    presenceLabel: "Есть ли уже сайт или соцсети?",
    presenceYes: "Да",
    presenceNo: "Нет",
    presenceLinkPh: "Ссылка (опционально)",
    urgencyLabel: "Срочность",
    urgencies: ["Горит 🔥", "В течение месяца", "Пока смотрю"],
    budgetLabel: "Примерный бюджет",
    budgets: ["До 3 000₪", "3 000–8 000₪", "8 000–20 000₪", "Обсудим"],
    msgLabel: "Что самое важное для вас в этом проекте?",
    msgPh: "Опишите в 2–3 предложениях…",
    submit: "Отправить в WhatsApp",
    next: "Далее →",
    back: "← Назад",
    reqName: "Введите имя",
    reqPhone: "Введите телефон",
    reqServices: "Выберите хотя бы одно направление",
    reqMsg: "Напишите пару слов",
    waPrefix: "📋 Новая заявка — Maestro\n\n",
    waName: "Имя",
    waPhone: "Телефон",
    waBiz: "Тип бизнеса",
    waServices: "Интересует",
    waPresence: "Присутствие в сети",
    waUrgency: "Срочность",
    waBudget: "Бюджет",
    waMsg: "Комментарий",
  },
  he: {
    dir: "rtl",
    title: "MAESTRO",
    subtitle: "פנייה לשיתוף פעולה",
    steps: ["עליך", "הפרויקט", "סיכום"],
    nameLabel: "שם מלא",
    namePh: "ישראל ישראלי",
    phoneLabel: "טלפון",
    phonePh: "052-0000000",
    bizLabel: "סוג עסק",
    bizTypes: ["עוסק מורשה / פטור", "חברה בע\"מ", "פרילנסר", "בשלבי הקמה"],
    servicesLabel: "מה מעניין אותך",
    servicesHint: "ניתן לבחור כמה",
    services: [
      { id: "web",     label: "אתר / דף נחיתה" },
      { id: "smm",     label: "ניהול רשתות חברתיות" },
      { id: "ads",     label: "פרסום ממומן (Meta / Google)" },
      { id: "brand",   label: "מיתוג" },
      { id: "video",   label: "הפקת וידאו / צילום" },
      { id: "bot",     label: "אוטומציה / בוט" },
      { id: "seo",     label: "קידום אורגני (SEO)" },
      { id: "partner", label: "שותפות" },
      { id: "hybrid",  label: "מסגרת היברידית" },
    ],
    presenceLabel: "האם יש כבר אתר או רשתות חברתיות?",
    presenceYes: "כן",
    presenceNo: "לא",
    presenceLinkPh: "קישור (אופציונלי)",
    urgencyLabel: "דחיפות",
    urgencies: ["דחוף 🔥", "תוך חודש", "בשלב בדיקה"],
    budgetLabel: "תקציב משוער",
    budgets: ["עד 3,000₪", "3,000–8,000₪", "8,000–20,000₪", "נדון"],
    msgLabel: "מה הכי חשוב לך בפרויקט הזה?",
    msgPh: "תאר/י ב-2–3 משפטים…",
    submit: "שלח בוואטסאפ",
    next: "הבא ←",
    back: "→ חזרה",
    reqName: "נא להזין שם",
    reqPhone: "נא להזין טלפון",
    reqServices: "בחר לפחות תחום אחד",
    reqMsg: "כתוב/י כמה מילים",
    waPrefix: "📋 פנייה חדשה — Maestro\n\n",
    waName: "שם",
    waPhone: "טלפון",
    waBiz: "סוג עסק",
    waServices: "מעניין",
    waPresence: "נוכחות דיגיטלית",
    waUrgency: "דחיפות",
    waBudget: "תקציב",
    waMsg: "הערה",
  },
};

const PHONE = "972524388967";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { background: #0c0c0e; }

  .mf-root {
    min-height: 100vh;
    background: #0c0c0e;
    background-image:
      radial-gradient(ellipse 70% 45% at 85% 5%, rgba(184,149,90,0.09) 0%, transparent 60%),
      radial-gradient(ellipse 55% 35% at 5% 90%, rgba(58,141,255,0.06) 0%, transparent 60%);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 44px 20px 72px;
    font-family: 'DM Sans', sans-serif;
  }

  .mf-card {
    width: 100%;
    max-width: 520px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 22px;
    padding: 40px 38px 38px;
    backdrop-filter: blur(12px);
    position: relative;
  }

  /* ── Lang switcher ── */
  .mf-lang {
    position: absolute;
    top: 22px;
    right: 22px;
    display: flex;
    gap: 3px;
    background: rgba(255,255,255,0.05);
    border-radius: 8px;
    padding: 3px;
  }
  [dir="rtl"] .mf-lang { right: auto; left: 22px; }
  .mf-lang button {
    background: none;
    border: none;
    cursor: pointer;
    color: rgba(255,255,255,0.3);
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    padding: 4px 10px;
    border-radius: 6px;
    transition: all 0.18s;
  }
  .mf-lang button.active {
    background: rgba(201,169,110,0.18);
    color: #C9A96E;
  }

  /* ── Header ── */
  .mf-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 13px;
    letter-spacing: 0.5em;
    color: #C9A96E;
    margin-bottom: 3px;
  }
  .mf-subtitle {
    font-size: 12px;
    color: rgba(255,255,255,0.28);
    letter-spacing: 0.04em;
    margin-bottom: 30px;
  }

  /* ── Progress bar ── */
  .mf-progress {
    display: flex;
    align-items: center;
    gap: 0;
    margin-bottom: 30px;
  }
  .mf-step {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    letter-spacing: 0.06em;
    color: rgba(255,255,255,0.25);
    white-space: nowrap;
  }
  .mf-step.active { color: #C9A96E; }
  .mf-step.done   { color: rgba(201,169,110,0.45); }
  .mf-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: rgba(255,255,255,0.12);
    flex-shrink: 0;
  }
  .mf-step.active .mf-dot { background: #C9A96E; box-shadow: 0 0 6px rgba(201,169,110,0.5); }
  .mf-step.done .mf-dot   { background: rgba(201,169,110,0.4); }
  .mf-line {
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 0 8px;
  }

  /* ── Section title ── */
  .mf-section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px;
    font-weight: 300;
    color: rgba(255,255,255,0.88);
    margin-bottom: 22px;
    letter-spacing: 0.02em;
  }

  /* ── Fields ── */
  .mf-field { margin-bottom: 18px; }
  .mf-label {
    display: block;
    font-size: 10.5px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
    margin-bottom: 8px;
  }
  .mf-input, .mf-textarea {
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px;
    color: rgba(255,255,255,0.82);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    padding: 11px 14px;
    outline: none;
    transition: border-color 0.2s;
  }
  .mf-input:focus, .mf-textarea:focus { border-color: rgba(201,169,110,0.4); }
  .mf-input.err, .mf-textarea.err     { border-color: rgba(255,80,80,0.5); }
  .mf-input::placeholder, .mf-textarea::placeholder { color: rgba(255,255,255,0.18); }
  .mf-textarea { resize: vertical; min-height: 96px; }
  .mf-err { font-size: 11px; color: #ff6b6b; margin-top: 5px; }

  /* ── Pills ── */
  .mf-pills { display: flex; flex-wrap: wrap; gap: 7px; }
  .mf-pill {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 100px;
    color: rgba(255,255,255,0.5);
    font-family: 'DM Sans', sans-serif;
    font-size: 12.5px;
    padding: 7px 15px;
    cursor: pointer;
    transition: all 0.18s;
    white-space: nowrap;
  }
  .mf-pill:hover { border-color: rgba(201,169,110,0.3); color: rgba(255,255,255,0.78); }
  .mf-pill.sel {
    background: rgba(201,169,110,0.12);
    border-color: rgba(201,169,110,0.5);
    color: #C9A96E;
  }

  /* ── Yes/No segment ── */
  .mf-segment { display: flex; gap: 8px; }
  .mf-seg {
    flex: 1;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px;
    color: rgba(255,255,255,0.48);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    padding: 10px;
    cursor: pointer;
    transition: all 0.18s;
  }
  .mf-seg.sel {
    background: rgba(201,169,110,0.12);
    border-color: rgba(201,169,110,0.5);
    color: #C9A96E;
  }

  .mf-hint {
    font-size: 11px;
    color: rgba(255,255,255,0.22);
    margin-bottom: 10px;
  }

  /* ── Divider ── */
  .mf-divider {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 20px 0;
  }

  /* ── Navigation ── */
  .mf-nav {
    display: flex;
    gap: 10px;
    margin-top: 28px;
  }
  .mf-btn-back {
    background: none;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    color: rgba(255,255,255,0.38);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    padding: 11px 18px;
    cursor: pointer;
    transition: all 0.18s;
    white-space: nowrap;
  }
  .mf-btn-back:hover { border-color: rgba(255,255,255,0.22); color: rgba(255,255,255,0.65); }

  .mf-btn-next {
    flex: 1;
    background: linear-gradient(135deg, #C9A96E 0%, #a8843e 100%);
    border: none;
    border-radius: 10px;
    color: #0c0c0e;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.04em;
    padding: 13px 20px;
    cursor: pointer;
    transition: opacity 0.18s;
  }
  .mf-btn-next:hover { opacity: 0.86; }

  .mf-btn-submit {
    flex: 1;
    background: linear-gradient(135deg, #25D366 0%, #1aa550 100%);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.04em;
    padding: 13px 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: opacity 0.18s;
  }
  .mf-btn-submit:hover { opacity: 0.86; }

  /* ── Mobile ── */
  @media (max-width: 560px) {
    .mf-card { padding: 30px 22px 28px; border-radius: 16px; }
    .mf-root { padding: 20px 12px 50px; }
  }
`;

const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function App() {
  const [lang, setLang] = useState("ru");
  const t = T[lang];

  const [step, setStep]         = useState(0);
  const [errors, setErrors]     = useState({});
  const [name, setName]         = useState("");
  const [phone, setPhone]       = useState("");
  const [biz, setBiz]           = useState("");
  const [services, setServices] = useState([]);
  const [presence, setPresence] = useState(null);
  const [presLink, setPresLink] = useState("");
  const [urgency, setUrgency]   = useState("");
  const [budget, setBudget]     = useState("");
  const [msg, setMsg]           = useState("");

  const toggleSvc = (id) =>
    setServices(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const validate = (s) => {
    const e = {};
    if (s === 0) {
      if (!name.trim())  e.name  = t.reqName;
      if (!phone.trim()) e.phone = t.reqPhone;
    }
    if (s === 1 && services.length === 0) e.services = t.reqServices;
    if (s === 2 && !msg.trim())           e.msg      = t.reqMsg;
    return e;
  };

  const next = () => {
    const e = validate(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setStep(s => s + 1);
  };

  const back = () => { setErrors({}); setStep(s => s - 1); };

  const submit = () => {
    const e = validate(2);
    if (Object.keys(e).length) { setErrors(e); return; }

    const svcLabels = t.services
      .filter(s => services.includes(s.id))
      .map(s => s.label)
      .join(", ");

    const lines = [
      t.waPrefix,
      `${t.waName}: ${name}`,
      `${t.waPhone}: ${phone}`,
      biz     ? `${t.waBiz}: ${biz}`          : null,
      `${t.waServices}: ${svcLabels}`,
      presence !== null
        ? `${t.waPresence}: ${presence ? t.presenceYes : t.presenceNo}${presLink ? " — " + presLink : ""}`
        : null,
      urgency ? `${t.waUrgency}: ${urgency}`  : null,
      budget  ? `${t.waBudget}: ${budget}`    : null,
      `${t.waMsg}: ${msg}`,
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(lines)}`, "_blank");
  };

  const sc = (i) => i === step ? "mf-step active" : i < step ? "mf-step done" : "mf-step";
  const pc = (val, cur) => `mf-pill${val === cur ? " sel" : ""}`;

  return (
    <>
      <style>{styles}</style>
      <div className="mf-root" dir={t.dir}>
        <div className="mf-card">

          {/* Lang switcher */}
          <div className="mf-lang">
            <button className={lang === "ru" ? "active" : ""} onClick={() => setLang("ru")}>RU</button>
            <button className={lang === "he" ? "active" : ""} onClick={() => setLang("he")}>HE</button>
          </div>

          {/* Header */}
          <div className="mf-logo">{t.title}</div>
          <div className="mf-subtitle">{t.subtitle}</div>

          {/* Progress */}
          <div className="mf-progress">
            {t.steps.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : undefined }}>
                <div className={sc(i)}>
                  <div className="mf-dot" />
                  {s}
                </div>
                {i < 2 && <div className="mf-line" />}
              </div>
            ))}
          </div>

          {/* ─── Step 0 ─── */}
          {step === 0 && (
            <>
              <div className="mf-section-title">{t.steps[0]}</div>

              <div className="mf-field">
                <label className="mf-label">{t.nameLabel}</label>
                <input className={`mf-input${errors.name ? " err" : ""}`}
                  placeholder={t.namePh} value={name}
                  onChange={e => setName(e.target.value)} />
                {errors.name && <div className="mf-err">{errors.name}</div>}
              </div>

              <div className="mf-field">
                <label className="mf-label">{t.phoneLabel}</label>
                <input className={`mf-input${errors.phone ? " err" : ""}`}
                  placeholder={t.phonePh} value={phone}
                  onChange={e => setPhone(e.target.value)} />
                {errors.phone && <div className="mf-err">{errors.phone}</div>}
              </div>

              <div className="mf-field">
                <label className="mf-label">{t.bizLabel}</label>
                <div className="mf-pills">
                  {t.bizTypes.map(b => (
                    <button key={b} className={pc(b, biz)} onClick={() => setBiz(b === biz ? "" : b)}>{b}</button>
                  ))}
                </div>
              </div>

              <div className="mf-nav">
                <button className="mf-btn-next" onClick={next}>{t.next}</button>
              </div>
            </>
          )}

          {/* ─── Step 1 ─── */}
          {step === 1 && (
            <>
              <div className="mf-section-title">{t.steps[1]}</div>

              <div className="mf-field">
                <label className="mf-label">{t.servicesLabel}</label>
                <div className="mf-hint">{t.servicesHint}</div>
                <div className="mf-pills">
                  {t.services.map(s => (
                    <button key={s.id}
                      className={`mf-pill${services.includes(s.id) ? " sel" : ""}`}
                      onClick={() => toggleSvc(s.id)}>{s.label}</button>
                  ))}
                </div>
                {errors.services && <div className="mf-err">{errors.services}</div>}
              </div>

              <div className="mf-divider" />

              <div className="mf-field">
                <label className="mf-label">{t.presenceLabel}</label>
                <div className="mf-segment">
                  <button className={`mf-seg${presence === true  ? " sel" : ""}`}
                    onClick={() => setPresence(presence === true  ? null : true)}>{t.presenceYes}</button>
                  <button className={`mf-seg${presence === false ? " sel" : ""}`}
                    onClick={() => setPresence(presence === false ? null : false)}>{t.presenceNo}</button>
                </div>
                {presence && (
                  <input className="mf-input" style={{ marginTop: 8 }}
                    placeholder={t.presenceLinkPh} value={presLink}
                    onChange={e => setPresLink(e.target.value)} />
                )}
              </div>

              <div className="mf-field">
                <label className="mf-label">{t.urgencyLabel}</label>
                <div className="mf-pills">
                  {t.urgencies.map(u => (
                    <button key={u} className={pc(u, urgency)} onClick={() => setUrgency(u === urgency ? "" : u)}>{u}</button>
                  ))}
                </div>
              </div>

              <div className="mf-field">
                <label className="mf-label">{t.budgetLabel}</label>
                <div className="mf-pills">
                  {t.budgets.map(b => (
                    <button key={b} className={pc(b, budget)} onClick={() => setBudget(b === budget ? "" : b)}>{b}</button>
                  ))}
                </div>
              </div>

              <div className="mf-nav">
                <button className="mf-btn-back" onClick={back}>{t.back}</button>
                <button className="mf-btn-next" onClick={next}>{t.next}</button>
              </div>
            </>
          )}

          {/* ─── Step 2 ─── */}
          {step === 2 && (
            <>
              <div className="mf-section-title">{t.steps[2]}</div>

              <div className="mf-field">
                <label className="mf-label">{t.msgLabel}</label>
                <textarea className={`mf-textarea${errors.msg ? " err" : ""}`}
                  placeholder={t.msgPh} value={msg}
                  onChange={e => setMsg(e.target.value)} />
                {errors.msg && <div className="mf-err">{errors.msg}</div>}
              </div>

              <div className="mf-nav">
                <button className="mf-btn-back" onClick={back}>{t.back}</button>
                <button className="mf-btn-submit" onClick={submit}>
                  <WaIcon />
                  {t.submit}
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </>
  );
}
