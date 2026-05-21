// FL Portal — Autopilot
// Runs a scripted user journey when URL contains ?demo=1
// Drives the real React app via native events (clicks + input dispatches).

(function () {
  if (!/[?&]demo=1/.test(location.search)) return;

  // ---------- helpers ----------
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // React-friendly input setter (works with controlled inputs)
  function setReactValue(el, value) {
    const proto = el.tagName === 'TEXTAREA'
      ? window.HTMLTextAreaElement.prototype
      : el.tagName === 'SELECT'
        ? window.HTMLSelectElement.prototype
        : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function $(sel, root = document) { return root.querySelector(sel); }
  function $all(sel, root = document) { return [...root.querySelectorAll(sel)]; }

  // Find an element by text content (case-insensitive contains)
  function byText(selector, text, root = document) {
    const re = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    return $all(selector, root).find(el => re.test(el.textContent || ''));
  }

  // Wait for selector to appear (or text match)
  async function waitFor(matcher, { timeout = 8000 } = {}) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const el = typeof matcher === 'function' ? matcher() : $(matcher);
      if (el) return el;
      await sleep(80);
    }
    throw new Error('waitFor timed out: ' + matcher);
  }

  // ---------- Visual cursor ----------
  const cursor = document.createElement('div');
  cursor.id = 'fl-autopilot-cursor';
  cursor.innerHTML = `
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M5 3 5 22 10 17 13 24 16 23 13 16 20 16 Z"
            fill="#161618" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>
    <span class="ring"></span>
  `;
  Object.assign(cursor.style, {
    position: 'fixed',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%,-50%)',
    pointerEvents: 'none',
    zIndex: 99999,
    transition: 'left 0.7s cubic-bezier(0.4,0.0,0.2,1), top 0.7s cubic-bezier(0.4,0.0,0.2,1)',
    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.25))',
  });
  const style = document.createElement('style');
  style.textContent = `
    #fl-autopilot-cursor .ring {
      position: absolute;
      left: 14px; top: 14px;
      width: 0; height: 0;
      border: 2px solid #161618;
      border-radius: 50%;
      transform: translate(-50%,-50%);
      opacity: 0;
    }
    #fl-autopilot-cursor.click .ring {
      animation: fl-ap-click 0.6s ease-out;
    }
    @keyframes fl-ap-click {
      0% { width: 8px; height: 8px; opacity: 0.8; }
      100% { width: 48px; height: 48px; opacity: 0; }
    }
    #fl-autopilot-status {
      position: fixed;
      left: 50%; bottom: 24px;
      transform: translateX(-50%);
      background: rgba(20,20,22,0.92);
      color: #fff;
      padding: 10px 18px;
      border-radius: 999px;
      font: 500 13px/1 -apple-system, "Inter", sans-serif;
      letter-spacing: 0.04em;
      z-index: 99998;
      backdrop-filter: blur(8px);
      pointer-events: none;
      box-shadow: 0 8px 24px rgba(0,0,0,0.18);
      display: flex; align-items: center; gap: 10px;
    }
    #fl-autopilot-status .dot {
      width: 6px; height: 6px; border-radius: 50%;
      background: oklch(0.75 0.18 155);
      box-shadow: 0 0 8px oklch(0.75 0.18 155);
    }
  `;
  document.head.appendChild(style);

  let status;
  function setStatus(text) {
    if (!status) {
      status = document.createElement('div');
      status.id = 'fl-autopilot-status';
      document.body.appendChild(status);
    }
    status.innerHTML = `<span class="dot"></span>${text}`;
  }

  function moveCursorTo(el) {
    const r = el.getBoundingClientRect();
    cursor.style.left = (r.left + r.width / 2) + 'px';
    cursor.style.top = (r.top + r.height / 2) + 'px';
  }

  // Scroll the page so el is centered (or comfortably in view) before interacting.
  // Uses window.scroll (NOT scrollIntoView) and respects an offset for the
  // sticky topbar.
  async function ensureVisible(el, { topPad = 140, bottomPad = 160, smooth = true } = {}) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    let dy = 0;
    if (r.top < topPad) {
      dy = r.top - topPad;
    } else if (r.bottom > vh - bottomPad) {
      dy = r.bottom - (vh - bottomPad);
    }
    if (Math.abs(dy) > 2) {
      window.scrollBy({ top: dy, left: 0, behavior: smooth ? 'smooth' : 'auto' });
      // wait for smooth scroll to settle
      await sleep(smooth ? 650 : 30);
    }
  }

  async function clickEl(el, { hover = 1100, after = 700 } = {}) {
    if (!el) return;
    await ensureVisible(el);
    moveCursorTo(el);
    await sleep(hover);
    cursor.classList.add('click');
    el.click();
    await sleep(180);
    cursor.classList.remove('click');
    await sleep(after);
  }

  async function typeInto(el, text, { perChar = 45, after = 500 } = {}) {
    if (!el) return;
    await ensureVisible(el);
    moveCursorTo(el);
    el.focus && el.focus();
    await sleep(220);
    // type char by char for visual effect, but commit final value at the end
    let cur = '';
    for (const ch of text) {
      cur += ch;
      setReactValue(el, cur);
      await sleep(perChar);
    }
    await sleep(after);
  }

  // ---------- The journey ----------
  async function journey() {
    document.body.appendChild(cursor);

    // 1) Login
    setStatus('Login · entrando no FL Portal');
    const submit = await waitFor(() => byText('button.btn-primary', 'Entrar'));
    await sleep(1800);
    await clickEl(submit, { hover: 1300, after: 1900 });

    // 2) Navigate to Cotações
    setStatus('Abrindo Cotações');
    const navCot = await waitFor(() => byText('.nav-item', 'Cotações'));
    await clickEl(navCot, { hover: 1100, after: 1600 });

    // 3) Nova cotação
    setStatus('Iniciando nova cotação');
    const novaCot = await waitFor(() => byText('button', 'Nova cotação'));
    await clickEl(novaCot, { hover: 1300, after: 1600 });

    // ---- Wizard ----
    // STEP 1 — Produto: E&O
    setStatus('Etapa 1 · Selecionando produto E&O');
    const eoCard = await waitFor(() => {
      const cards = $all('.opt');
      return cards.find(c => /^\s*E&O/.test(c.querySelector('.opt-name')?.textContent || ''));
    });
    await clickEl(eoCard, { hover: 1600, after: 1300 });
    let next = await waitFor(() => byText('.wz-foot-actions button.btn-primary', 'Continuar'));
    await clickEl(next, { hover: 900, after: 1500 });

    // STEP 2 — Tipo (Advogados) + Modalidade (Novo)
    setStatus('Etapa 2 · Tipo: Advogados · Seguro novo');
    const advCard = await waitFor(() => {
      return $all('.opt.compact').find(c => /Advogados/.test(c.textContent || ''));
    });
    await clickEl(advCard, { hover: 1300, after: 1100 });

    const novoCard = await waitFor(() => {
      return $all('.opt.modality').find(c => /Seguro novo/i.test(c.textContent || ''));
    });
    await clickEl(novoCard, { hover: 1100, after: 1200 });
    next = await waitFor(() => byText('.wz-foot-actions button.btn-primary', 'Continuar'));
    await clickEl(next, { hover: 900, after: 1500 });

    // STEP 3 — Cliente (CNPJ)
    setStatus('Etapa 3 · Consultando CNPJ do cliente');
    const cnpjInput = await waitFor(() => $('input[placeholder*="00.000.000"]'));
    await typeInto(cnpjInput, '12345678000190', { perChar: 65, after: 700 });
    const consultar = byText('button.btn-primary', 'Consultar CNPJ');
    await clickEl(consultar, { hover: 1100, after: 1800 });

    setStatus('Etapa 3 · Preenchendo contato responsável');
    const contNome = await waitFor(() => $('input[placeholder*="Helena Veloso"]'));
    await typeInto(contNome, 'Dra. Helena Veloso', { perChar: 50, after: 450 });
    const contCargo = $('input[placeholder*="Sócia"]');
    await typeInto(contCargo, 'Sócia Administradora', { perChar: 45, after: 450 });
    const contMail = $('input[type="email"][placeholder*="contato@"]');
    await typeInto(contMail, 'helena@velaris.adv.br', { perChar: 40, after: 600 });

    next = byText('.wz-foot-actions button.btn-primary', 'Continuar');
    await clickEl(next, { hover: 900, after: 1500 });

    // STEP 4 — Perfil (especialidades + faturamento)
    setStatus('Etapa 4 · Selecionando especialidades');
    for (const name of ['Tributário', 'Empresarial', 'Cível']) {
      const chip = $all('.chip-opt').find(c => new RegExp(name).test(c.textContent || ''));
      if (chip) await clickEl(chip, { hover: 600, after: 400 });
    }

    setStatus('Etapa 4 · Informando faturamento');
    const fatInputs = $all('input.f-input.with-prefix.t-num');
    if (fatInputs[0]) await typeInto(fatInputs[0], '8500000', { perChar: 60, after: 450 });
    if (fatInputs[1]) await typeInto(fatInputs[1], '9800000', { perChar: 60, after: 450 });
    const profInput = $all('input.f-input.t-num').find(i => /22|profissionais/i.test(i.placeholder || ''));
    if (profInput) await typeInto(profInput, '22', { perChar: 110, after: 450 });

    next = byText('.wz-foot-actions button.btn-primary', 'Continuar');
    await clickEl(next, { hover: 900, after: 1500 });

    // STEP 5 — Controles (Sim para todos)
    setStatus('Etapa 5 · Confirmando controles internos');
    const rows = $all('.yn-row');
    for (const r of rows) {
      const sim = $all('button', r).find(b => /^Sim$/i.test(b.textContent || ''));
      if (sim) await clickEl(sim, { hover: 380, after: 320 });
    }

    next = byText('.wz-foot-actions button.btn-primary', 'Continuar');
    await clickEl(next, { hover: 900, after: 1500 });

    // STEP 6 — Limites (já pré-preenchido com R$ 5.000.000) → continuar
    setStatus('Etapa 6 · Limites e condições comerciais');
    await sleep(1600);
    next = byText('.wz-foot-actions button.btn-primary', 'Continuar');
    await clickEl(next, { hover: 1300, after: 1500 });

    // STEP 7 — Resumo → Analisar
    setStatus('Etapa 7 · Enviando para análise');
    const analyze = await waitFor(() => byText('button.btn-accent', 'Analisar'));
    await clickEl(analyze, { hover: 1700, after: 2200 });

    setStatus('Cotação enviada · jornada completa');
    await sleep(5000);

    // Loop again
    setStatus('Reiniciando demonstração…');
    await sleep(1200);
    location.reload();
  }

  // Kick off after first paint
  window.addEventListener('load', () => {
    setTimeout(() => {
      journey().catch(err => {
        console.error('[autopilot] failed', err);
        setStatus('Erro no autopilot · recarregando…');
        setTimeout(() => location.reload(), 2000);
      });
    }, 600);
  });
})();
