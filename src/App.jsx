import { useEffect, useMemo, useRef, useState } from 'react';
import './budget-ux.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';

const eventChoices = [
  { value: 'Casamento' },
  { value: 'Aniversário' },
  { value: 'Festa infantil' },
  { value: 'Evento empresarial' },
  { value: 'Chá da tarde' },
  { value: 'Outro' },
];

const galleryItems = [
  { caption: 'Cerimônia' },
  { caption: 'Ambiente' },
  { caption: 'Detalhes' },
  { caption: 'Gastronomia' },
  { caption: 'Música' },
  { caption: 'Celebração' },
];

const gardenEventChoices = eventChoices;

const gardenGalleryItems = [
  { caption: 'Ambiente' },
  { caption: 'Gastronomia' },
  { caption: 'Detalhes' },
];

function ArrowIcon({ direction = 'right' }) {
  return (
    <svg className={`icon icon-${direction}`} viewBox="0 0 28 16" aria-hidden="true">
      <path d="M1 8h24M18 1l7 7-7 7" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path className={open ? 'menu-line menu-line-top is-open' : 'menu-line menu-line-top'} d="M3 7h18" />
      <path className={open ? 'menu-line menu-line-bottom is-open' : 'menu-line menu-line-bottom'} d="M3 17h18" />
    </svg>
  );
}

function WaveGlyph() {
  return (
    <svg className="wave-glyph" viewBox="0 0 80 18" aria-hidden="true">
      <path d="M1 9c13-10 25-10 39 0s26 10 39 0" />
    </svg>
  );
}

function BotanicalBranch({ className = '' }) {
  return (
    <svg className={`botanical ${className}`} viewBox="0 0 220 300" aria-hidden="true">
      <path d="M38 278C72 219 97 153 151 31" />
      <path d="M82 201C52 194 32 176 20 151M102 157c33-9 55-27 70-55M126 101C99 91 82 72 73 49M67 233c-24-4-42-17-55-37M141 67c25-8 44-22 58-42" />
      <ellipse cx="27" cy="159" rx="8" ry="23" transform="rotate(-48 27 159)" />
      <ellipse cx="48" cy="181" rx="8" ry="23" transform="rotate(-58 48 181)" />
      <ellipse cx="19" cy="205" rx="8" ry="22" transform="rotate(-49 19 205)" />
      <ellipse cx="166" cy="112" rx="8" ry="23" transform="rotate(49 166 112)" />
      <ellipse cx="143" cy="133" rx="8" ry="23" transform="rotate(58 143 133)" />
      <ellipse cx="80" cy="58" rx="8" ry="23" transform="rotate(-42 80 58)" />
      <ellipse cx="104" cy="83" rx="8" ry="23" transform="rotate(-48 104 83)" />
      <ellipse cx="194" cy="34" rx="8" ry="23" transform="rotate(51 194 34)" />
    </svg>
  );
}

function TideDivider({ dark = false }) {
  return (
    <svg className={dark ? 'tide-divider tide-divider-dark' : 'tide-divider'} viewBox="0 0 1600 92" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 49c158 37 294-24 442-4 145 20 226 44 377 5 145-38 248 20 389 5 139-15 258-58 392-12" />
      {[210, 520, 810, 1120, 1400].map((x) => <path key={x} className="tide-tick" d={`M${x} 35v28`} />)}
    </svg>
  );
}

function MediaPlaceholder({ label, className = '' }) {
  return <div className={`media-placeholder ${className}`} role="img" aria-label={`Espaço reservado para foto: ${label}`}>
    <span className="media-placeholder-mark" aria-hidden="true">+</span>
    <span>Adicionar foto aqui</span>
    <small>{label}</small>
  </div>;
}

function Header({ scrolled, menuOpen, setMenuOpen, isGarden }) {
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-is-open' : ''}`}>
      <a className="wordmark" href="#inicio" onClick={closeMenu} aria-label="Modelo de espaço para eventos — início">
        <span>Modelo</span>
        <strong>Seu Espaço</strong>
        <WaveGlyph />
      </a>
      <nav id="mobile-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
        <a className="venue-switch" href={isGarden ? '/mar' : '/jardim'}>{isGarden ? 'Ver espaço à beira-mar' : 'Ver espaço jardim'}</a>
        <a href="#espacos" onClick={closeMenu}>Espaços</a>
        <a href="#experiencias" onClick={closeMenu}>Experiências</a>
        <a href="#galeria" onClick={closeMenu}>Galeria</a>
        <a className="nav-cta" href="#orcamento" onClick={closeMenu}>Orçamento <ArrowIcon /></a>
      </nav>
      <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen((value) => !value)}>
        <MenuIcon open={menuOpen} />
      </button>
    </header>
  );
}

function Hero({ isGarden }) {
  return (
    <section className={`hero ${isGarden ? 'hero-garden' : 'hero-sea'}`} id="inicio" aria-labelledby="hero-title">
      <div className="hero-stage">
        <MediaPlaceholder className="hero-media-placeholder" label={isGarden ? 'Foto ou vídeo de abertura do jardim' : 'Foto ou vídeo de abertura do espaço à beira-mar'} />
        <div className="hero-paper-finish" aria-hidden="true" />
        <svg className="hero-paper" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 325c114 55 203 38 296 75 113 45 103 123 214 159 120 39 203 5 300 43 92 36 134 98 190 139V1000H0Z" />
        </svg>
        <div className="hero-dock">
          <h1 id="hero-title">{isGarden ? <>Onde a vida<br /><em>floresce</em> junto.</> : <>A maré certa<br />para o seu <em>momento</em></>}</h1>
          <p>{isGarden ? 'Um jardim acolhedor, luzes quentes e celebrações que encontram espaço para respirar.' : 'Dois ambientes, duas propostas — do charme à beira-mar ao encontro entre folhas.'}</p>
          <a className="primary-button" href="#orcamento">Planejar meu evento <ArrowIcon /></a>
        </div>
        <div className="hero-tide">
          <TideDivider />
          <span className="tide-label tide-label-one">maré baixa</span>
          <span className="tide-label tide-label-two">maré cheia</span>
          <span className="tide-label tide-label-three">novos começos</span>
        </div>
        <a className="scroll-cue" href="#espacos" aria-label="Ir para os espaços">
          <span>deslize</span>
          <svg viewBox="0 0 16 28" aria-hidden="true"><path d="M8 1v23M2 18l6 7 6-7" /></svg>
        </a>
      </div>
    </section>
  );
}

function Spaces({ isGarden }) {
  return (
    <section className="spaces paper-section" id="espacos" aria-labelledby="spaces-title">
      <BotanicalBranch className="spaces-botanical" />
      <div className="section-heading reveal">
        <h2 id="spaces-title">{isGarden ? <>Um jardim,<br />muitas formas.</> : <>Dois espaços,<br />duas propostas.</>}</h2>
        <p>{isGarden ? 'Entre árvores, luzes e mesas generosas, cada encontro ganha uma atmosfera própria.' : 'Escolha primeiro pela atmosfera. Os detalhes, a gastronomia e a decoração encontram a medida da sua celebração.'}</p>
      </div>

      <article className="space-story space-story-sea reveal">
        <div className="space-copy">
          <span className="space-name">{isGarden ? 'Espaço Jardim' : 'Espaço Mar'}</span>
          <h3>{isGarden ? <>A natureza<br />recebe primeiro.</> : <>O horizonte<br />entra na cena.</>}</h3>
          <p>{isGarden ? 'Verde abundante e luz filtrada criam um cenário leve, próximo e naturalmente festivo.' : 'Uma atmosfera aberta e luminosa, com o mar participando de cada enquadramento.'}</p>
          <a href="#orcamento" onClick={() => document.getElementById('space')?.focus()}>Quero conhecer <ArrowIcon /></a>
        </div>
        <figure className="space-image parallax-media" data-parallax="0.035">
          <MediaPlaceholder label={isGarden ? 'Foto do Espaço Jardim' : 'Foto do Espaço Mar'} />
          <figcaption>{isGarden ? 'Folhas, cor e frescor' : 'Azul, luz e horizonte'}</figcaption>
        </figure>
      </article>

      <blockquote className="space-quote reveal">
        <span>{isGarden ? 'da luz entre as folhas' : 'do charme à beira-mar'}</span>
        <WaveGlyph />
        <span>{isGarden ? 'ao calor de estar junto' : 'ao encanto de um jardim'}</span>
      </blockquote>

      <article className="space-story space-story-garden reveal">
        <figure className="space-image parallax-media" data-parallax="-0.03">
          <MediaPlaceholder label={isGarden ? 'Foto da área de convivência' : 'Foto da área de convivência'} />
          <figcaption>Verde, cor e encontro</figcaption>
        </figure>
        <div className="space-copy">
          <span className="space-name">Espaço Jardim</span>
          <h3>Um encontro<br />mais perto.</h3>
          <p>Uma presença acolhedora, cercada por natureza, texturas e mesas que convidam a ficar.</p>
          <a href="#orcamento" onClick={() => document.getElementById('space')?.focus()}>Quero conhecer <ArrowIcon /></a>
        </div>
      </article>
    </section>
  );
}

function Experiences({ activeEvent, setActiveEvent, isGarden }) {
  const choices = isGarden ? gardenEventChoices : eventChoices;
  const current = choices[activeEvent];
  return (
    <section className="experiences" id="experiencias" aria-labelledby="experiences-title">
      <div className="experiences-inner">
        <div className="experience-list reveal">
          <h2 id="experiences-title">Cada celebração<br />encontra sua forma.</h2>
          <p className="experience-intro">Passe pelas possibilidades. O cenário muda; o cuidado com o momento permanece.</p>
          <div className="event-buttons" role="group" aria-label="Tipos de celebração">
            {choices.map((event, index) => (
              <button type="button" key={event.value} className={activeEvent === index ? 'event-button is-active' : 'event-button'} aria-pressed={activeEvent === index} onMouseEnter={() => setActiveEvent(index)} onFocus={() => setActiveEvent(index)} onClick={() => setActiveEvent(index)}>
                <span>{event.value}</span>
                <ArrowIcon />
              </button>
            ))}
          </div>
        </div>
        <figure className="experience-photo reveal" key={current.value}>
          <MediaPlaceholder label={`Foto para ${current.value.toLowerCase()}`} />
          <figcaption>{current.value}</figcaption>
        </figure>
      </div>
      <TideDivider dark />
    </section>
  );
}

function Gallery({ isGarden }) {
  const viewportRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScrollLeft: 0, pointerId: null });
  const [galleryProgress, setGalleryProgress] = useState(0);

  const syncGalleryProgress = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    setGalleryProgress(Math.round((viewport.scrollLeft / maxScroll) * 100));
  };

  const moveGallery = (event) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const progress = Number(event.target.value);
    viewport.scrollLeft = (progress / 100) * (viewport.scrollWidth - viewport.clientWidth);
    setGalleryProgress(progress);
  };

  const startGalleryDrag = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: viewport.scrollLeft,
      pointerId: event.pointerId,
    };
    viewport.classList.add('is-dragging');
    viewport.setPointerCapture?.(event.pointerId);
  };

  const dragGallery = (event) => {
    const viewport = viewportRef.current;
    if (!viewport || !dragRef.current.active) return;
    viewport.scrollLeft = dragRef.current.startScrollLeft - (event.clientX - dragRef.current.startX);
  };

  const stopGalleryDrag = () => {
    const viewport = viewportRef.current;
    if (!viewport || !dragRef.current.active) return;
    const pointerId = dragRef.current.pointerId;
    dragRef.current.active = false;
    viewport.classList.remove('is-dragging');
    if (pointerId !== null && viewport.hasPointerCapture?.(pointerId)) viewport.releasePointerCapture(pointerId);
  };

  return (
    <section className="gallery paper-section" id="galeria" aria-labelledby="gallery-title">
      <div className="gallery-heading reveal">
        <h2 id="gallery-title">Fragmentos de<br />uma celebração.</h2>
        <p>Espaço reservado para as fotos reais das celebrações, dos ambientes e dos detalhes.</p>
      </div>
      <div className="gallery-slider-wrap">
        <span>Arraste para explorar</span>
        <input className="gallery-slider" type="range" min="0" max="100" value={galleryProgress} onChange={moveGallery} aria-label="Posição da galeria de fotos" />
      </div>
      <div
        className="gallery-viewport"
        ref={viewportRef}
        onScroll={syncGalleryProgress}
        onPointerDown={startGalleryDrag}
        onPointerMove={dragGallery}
        onPointerUp={stopGalleryDrag}
        onPointerCancel={stopGalleryDrag}
        onLostPointerCapture={stopGalleryDrag}
        onDragStart={(event) => event.preventDefault()}
        tabIndex="0"
        role="region"
        aria-label="Galeria de fotos com rolagem horizontal"
      >
        <div className="gallery-track">
          {(isGarden ? gardenGalleryItems : galleryItems).map((item, index) => (
            <figure className={`gallery-item gallery-item-${index + 1}`} key={`${item.caption}-${index}`}>
              <MediaPlaceholder label={item.caption} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function formatDate(value) {
  if (!value) return 'a definir';
  return new Intl.DateTimeFormat('pt-BR').format(new Date(`${value}T12:00:00`));
}

function BudgetForm({ isGarden }) {
  const draftKey = `modelo-eventos-budget-${isGarden ? 'garden' : 'sea'}`;
  const [formData, setFormData] = useState(() => {
    const defaults = {
    eventType: '',
    guests: '',
    date: '',
    time: '',
    flexible: false,
    space: isGarden ? 'Espaço Jardim' : 'Espaço Mar',
    name: '',
    notes: '',
    };
    try {
      const draft = JSON.parse(sessionStorage.getItem(draftKey) || 'null');
      if (!draft || typeof draft !== 'object' || Array.isArray(draft)) return defaults;
      const restored = { ...defaults };
      for (const key of Object.keys(defaults)) {
        if (typeof draft[key] === typeof defaults[key]) restored[key] = draft[key];
      }
      if (!eventChoices.some((choice) => choice.value === restored.eventType)) restored.eventType = '';
      if (!['Quero conhecer os dois', 'Espaço Mar', 'Espaço Jardim'].includes(restored.space)) restored.space = defaults.space;
      if (restored.date && (!/^\d{4}-\d{2}-\d{2}$/.test(restored.date) || Number.isNaN(new Date(`${restored.date}T12:00:00`).getTime()))) restored.date = '';
      return restored;
    } catch { return defaults; }
  });
  const [step, setStep] = useState(1);
  const [messagePreview, setMessagePreview] = useState('');
  const formRef = useRef(null);
  useEffect(() => {
    try { sessionStorage.setItem(draftKey, JSON.stringify(formData)); } catch { /* Private browsing may disable storage. */ }
  }, [draftKey, formData]);
  const [errors, setErrors] = useState({});
  const today = useMemo(() => {
    const local = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }, []);

  const update = (field, value) => {
    setMessagePreview('');
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = (all = false) => {
    const next = {};
    if (!formData.eventType) next.eventType = 'Escolha o tipo de celebração.';
    if (!/^\d+$/.test(formData.guests) || !Number.isSafeInteger(Number(formData.guests)) || Number(formData.guests) < 1) next.guests = 'Informe um número inteiro de convidados, maior que zero.';
    if (formData.date) {
      const parsed = new Date(`${formData.date}T12:00:00`);
      const valid = /^\d{4}-\d{2}-\d{2}$/.test(formData.date) && !Number.isNaN(parsed.getTime()) && parsed.getFullYear() === Number(formData.date.slice(0, 4)) && parsed.getMonth() + 1 === Number(formData.date.slice(5, 7)) && parsed.getDate() === Number(formData.date.slice(8, 10));
      if (!valid || formData.date < today) next.date = 'Escolha uma data válida a partir de hoje ou deixe a definir.';
    }
    if (all && formData.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(formData.time)) next.time = 'Informe um horário válido ou deixe a definir.';
    if (all && !formData.space) next.space = 'Escolha um espaço ou deixe os dois em aberto.';
    if (all && formData.name.trim().length < 2) next.name = 'Conte como podemos chamar você.';
    setErrors(next);
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(step === 2);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      if (step === 2 && ['eventType', 'guests', 'date'].includes(first)) setStep(1);
      requestAnimationFrame(() => formRef.current?.querySelector(`[name="${first}"]`)?.focus());
      return;
    }
    if (step === 1) {
      setStep(2);
      requestAnimationFrame(() => formRef.current?.querySelector('#space')?.focus());
      return;
    }

    const message = [
      'Olá! Gostaria de solicitar um orçamento.',
      '',
      `Meu nome: ${formData.name.trim()}`,
      `Tipo de evento: ${formData.eventType}`,
      `Espaço de interesse: ${formData.space}`,
      `Quantidade estimada de convidados: ${formData.guests}`,
      `Data desejada: ${formatDate(formData.date)}${formData.flexible ? ' (data flexível)' : ''}`,
      `Horário aproximado: ${formData.time || 'a definir'}`,
      `O que estou imaginando: ${formData.notes.trim() || 'Ainda quero descobrir com vocês.'}`,
      '',
      'Vi o site e gostaria de conversar sobre disponibilidade e proposta.',
    ].join('\n');

    setMessagePreview(message);
  };

  return (
    <section className="budget budget-ux" id="orcamento" aria-labelledby="budget-title">
      <BotanicalBranch className="budget-botanical" />
      <div className="budget-intro reveal">
        <h2 id="budget-title">{isGarden ? <>Vamos cultivar<br />o seu encontro.</> : <>Vamos encontrar<br />a sua maré.</>}</h2>
        <p>Conte o essencial. Ao finalizar, veja uma mensagem de exemplo que poderá ser adaptada ao atendimento do seu espaço.</p>
        <div className="request-summary" aria-live="polite">
          <span>Seu caderno</span>
          <dl>
            <div><dt>celebração</dt><dd>{formData.eventType || 'a definir'}</dd></div>
            <div><dt>convidados</dt><dd>{formData.guests || 'a definir'}</dd></div>
            <div><dt>quando</dt><dd>{formData.date ? `${formatDate(formData.date)} · ${formData.time || 'horário a definir'}` : 'a definir'}</dd></div>
            <div><dt>espaço</dt><dd>{formData.space || 'a definir'}</dd></div>
          </dl>
        </div>
      </div>

      <form ref={formRef} className="budget-form reveal" onSubmit={handleSubmit} noValidate>
        <p className="budget-step" aria-live="polite">Etapa {step} de 2 · {step === 1 ? 'Sua celebração' : 'Últimos detalhes'}</p>
        <div hidden={step !== 1}>
        <fieldset className="form-group">
          <legend>Qual celebração você imagina?</legend>
          <div className="event-type-grid">
            {eventChoices.map((choice) => (
              <label key={choice.value} className={formData.eventType === choice.value ? 'choice-tile is-selected' : 'choice-tile'}>
                <input type="radio" name="eventType" value={choice.value} checked={formData.eventType === choice.value} onChange={(event) => update('eventType', event.target.value)} aria-describedby={errors.eventType ? 'eventType-error' : undefined} />
                <span>{choice.value}</span>
              </label>
            ))}
          </div>
          {errors.eventType && <p className="field-error" id="eventType-error">{errors.eventType}</p>}
        </fieldset>

        <div className="form-pair">
          <div className="field">
            <label htmlFor="guests">Quantidade de pessoas</label>
            <input id="guests" name="guests" type="number" min="1" step="1" inputMode="numeric" placeholder="Ex.: 120" value={formData.guests} onChange={(event) => update('guests', event.target.value)} aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? 'guests-error' : undefined} />
            {errors.guests && <p className="field-error" id="guests-error">{errors.guests}</p>}
          </div>
        </div>
        <div className="field">
          <label htmlFor="date">Dia desejado <small>(opcional)</small></label>
          <input id="date" name="date" type="date" min={today} value={formData.date} onChange={(event) => update('date', event.target.value)} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'date-error' : 'date-hint'} />
          <p id="date-hint" className="budget-hint">{formData.date ? 'Pode mudar depois.' : 'Data a definir — tudo bem decidir depois.'}</p>
          {formData.date && <button className="budget-text-button" type="button" onClick={() => update('date', '')}>Deixar data a definir</button>}
          {errors.date && <p className="field-error" id="date-error">{errors.date}</p>}
        </div>
        </div>
        <div hidden={step !== 2}>
          <div className="field">
            <label htmlFor="space">Espaço de interesse</label>
            <select id="space" name="space" value={formData.space} onChange={(event) => update('space', event.target.value)} aria-invalid={Boolean(errors.space)} aria-describedby={errors.space ? 'space-error' : undefined}>
              <option value="">Escolha uma opção</option>
              <option>Quero conhecer os dois</option>
              <option>Espaço Mar</option>
              <option>Espaço Jardim</option>
            </select>
            {errors.space && <p className="field-error" id="space-error">{errors.space}</p>}
          </div>
          <div className="field">
            <label htmlFor="time">Horário aproximado <small>(opcional)</small></label>
            <input id="time" name="time" type="time" value={formData.time} onChange={(event) => update('time', event.target.value)} aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? 'time-error' : undefined} />
            <p className="budget-hint">{formData.time ? 'Uma estimativa já ajuda.' : 'Horário a definir — podemos conversar sobre isso.'}</p>
            {formData.time && <button className="budget-text-button" type="button" onClick={() => update('time', '')}>Deixar horário a definir</button>}
            {errors.time && <p className="field-error" id="time-error">{errors.time}</p>}
          </div>

        <label className="check-field">
          <input type="checkbox" checked={formData.flexible} onChange={(event) => update('flexible', event.target.checked)} />
          <span className="custom-check" aria-hidden="true" />
          Minha data pode ser flexível
        </label>

        <div className="field">
          <label htmlFor="name">Como podemos chamar você?</label>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Seu nome" value={formData.name} onChange={(event) => update('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
          {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="notes">O que não pode faltar? <small>(opcional)</small></label>
          <textarea id="notes" name="notes" rows="3" placeholder="Conte um pouco sobre o que você está imaginando" value={formData.notes} onChange={(event) => update('notes', event.target.value)} />
        </div>
        </div>

        {step === 2 && <button className="budget-text-button budget-back" type="button" onClick={() => { setStep(1); requestAnimationFrame(() => formRef.current?.querySelector('[name="eventType"]')?.focus()); }}>Voltar à celebração</button>}
        <button className="submit-button" type="submit">
          <span>{step === 1 ? 'Continuar para os detalhes' : 'Gerar mensagem de exemplo'}</span>
          <ArrowIcon />
        </button>
        {messagePreview && <div className="budget-fallback" role="status"><p>Prévia da mensagem — conecte o contato do seu espaço para receber pedidos.</p><textarea readOnly rows="9" aria-label="Mensagem de exemplo" value={messagePreview} /></div>}
        <p className="form-note">Demonstração: nenhuma mensagem é enviada. O rascunho fica temporariamente nesta aba, quando o navegador permite.</p>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span>Modelo</span>
        <strong>Seu Espaço</strong>
        <WaveGlyph />
      </div>
      <p>Dois espaços, duas propostas —<br />uma celebração com a sua medida.</p>
      <div className="footer-links"><span>Adicione aqui seus contatos e redes sociais.</span></div>
      <div className="footer-bottom">
        <span>Modelo de site para eventos</span>
        <a href="#inicio">Voltar ao início <ArrowIcon direction="up" /></a>
      </div>
    </footer>
  );
}

function Gateway() {
  return (
    <main className="gateway" aria-labelledby="gateway-title">
      <header className="gateway-brand">
        <span>Modelo</span><strong>Seu Espaço</strong><WaveGlyph />
      </header>
      <div className="gateway-intro">
        <h1 id="gateway-title">Qual paisagem<br />recebe o seu momento?</h1>
        <p>Dois espaços, duas atmosferas. Comece por onde a sua celebração parece pertencer.</p>
      </div>
      <div className="gateway-choices">
        <a className="gateway-choice gateway-sea" href="/mar">
          <MediaPlaceholder label="Foto de capa do Espaço Mar" />
          <span>À beira-mar</span><strong>Espaço Mar</strong><small>Conhecer este espaço</small><ArrowIcon />
        </a>
        <a className="gateway-choice gateway-garden" href="/jardim">
          <MediaPlaceholder label="Foto de capa do Espaço Jardim" />
          <span>Entre folhas</span><strong>Espaço Jardim</strong><small>Conhecer este espaço</small><ArrowIcon />
        </a>
      </div>
    </main>
  );
}

function VenueApp({ isGarden }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeEvent, setActiveEvent] = useState(0);

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, [isGarden]);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 36);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    const button = document.querySelector('.menu-button');
    const keydown = (event) => {
      if (!menuOpen) return;
      if (event.key === 'Escape') { setMenuOpen(false); button?.focus(); }
      if (event.key === 'Tab') {
        const items = [...document.querySelectorAll('.main-nav a'), button];
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    if (menuOpen) document.querySelector('.main-nav a')?.focus();
    window.addEventListener('keydown', keydown);
    return () => { document.body.classList.remove('menu-open'); window.removeEventListener('keydown', keydown); };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className={`venue-site ${isGarden ? 'garden-theme' : 'sea-theme'}`}>
      <Header scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} isGarden={isGarden} />
      <main id="conteudo">
        <Hero isGarden={isGarden} />
        <Spaces isGarden={isGarden} />
        <Experiences activeEvent={activeEvent} setActiveEvent={setActiveEvent} isGarden={isGarden} />
        <Gallery isGarden={isGarden} />
        <BudgetForm isGarden={isGarden} />
      </main>
      <Footer />
      </div>
    </>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/') {
    document.title = 'Modelo de site para eventos — escolha seu espaço';
    return <Gateway />;
  }
  document.title = path === '/jardim' ? 'Modelo de site para eventos — Jardim' : 'Modelo de site para eventos — Mar';
  return <VenueApp isGarden={path === '/jardim'} />;
}

export default App;
