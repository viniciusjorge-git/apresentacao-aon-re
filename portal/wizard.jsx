// FL Portal — Nova Cotação · Resumo step + wizard shell

// ============================================================
// Step 7 — Resumo
// ============================================================
function StepResumo({ state, onJumpTo, onSubmit, submitting }) {
  const produto = PRODUTOS.find(p => p.id === state.produto);
  const tipo = (TIPOS_POR_PRODUTO[state.produto] || []).find(t => t.id === state.tipo);
  const modalidade = MODALIDADES.find(m => m.id === state.modalidade);
  const cd = state.clienteData;
  const especNames = (state.especialidades || [])
    .map(id => ESPECIALIDADES_ADV.find(e => e.id === id)?.name)
    .filter(Boolean);
  const ctrlYes = Object.values(state.controles || {}).filter(v => v === 'sim').length;
  const ctrlTotal = CONTROLES_ADV.length;

  return (
    <div className="review">
      <Card num="1" title="Produto e modalidade" onEdit={() => onJumpTo(0)}>
        <div className="review-grid">
          <div>
            <div className="rk">Produto</div>
            <div className="rv">{produto?.name} <span style={{color:'var(--gray)', fontWeight:400}}>· {produto?.full}</span></div>
          </div>
          <div>
            <div className="rk">Tipo de risco</div>
            <div className="rv">{tipo?.name || '—'}</div>
          </div>
          <div className="span-2">
            <div className="rk">Tipo de seguro</div>
            <div className="rv">{modalidade?.name || '—'}</div>
          </div>
        </div>
      </Card>

      <Card num="2" title="Cliente" onEdit={() => onJumpTo(2)}>
        <div className="review-grid">
          <div className="span-2">
            <div className="rk">Razão Social</div>
            <div className="rv">{cd?.razao_social || '—'}</div>
          </div>
          <div>
            <div className="rk">CNPJ</div>
            <div className="rv t-mono">{state.cnpj || '—'}</div>
          </div>
          <div>
            <div className="rk">Porte</div>
            <div className="rv">{cd?.porte || '—'}</div>
          </div>
          <div className="span-2">
            <div className="rk">Endereço</div>
            <div className="rv">{cd ? `${cd.endereco} · ${cd.cidade}` : '—'}</div>
          </div>
          <div>
            <div className="rk">Contato</div>
            <div className="rv">{state.contatoNome || '—'}{state.contatoCargo ? ` · ${state.contatoCargo}` : ''}</div>
          </div>
          <div>
            <div className="rk">E-mail</div>
            <div className="rv">{state.contatoEmail || '—'}</div>
          </div>
        </div>
      </Card>

      <Card num="3" title="Perfil do risco" onEdit={() => onJumpTo(3)}>
        <div className="review-grid">
          <div className="span-2">
            <div className="rk">Áreas de especialidade ({especNames.length})</div>
            <div className="rv" style={{marginTop:6}}>
              {especNames.length === 0 ? '—' : especNames.map(n => <span key={n} className="tag-mini">{n}</span>)}
            </div>
          </div>
          <div>
            <div className="rk">Faturamento · últimos 12m</div>
            <div className="rv t-num">R$ {state.fatPassado || '—'}</div>
          </div>
          <div>
            <div className="rk">Faturamento · projetado</div>
            <div className="rv t-num">R$ {state.fatProjetado || '—'}</div>
          </div>
          <div>
            <div className="rk">Profissionais</div>
            <div className="rv t-num">{state.profissionais || '—'}</div>
          </div>
          <div>
            <div className="rk">% Causas relevantes</div>
            <div className="rv t-num">{state.pctRelevante || '0'}%</div>
          </div>
        </div>
      </Card>

      <Card num="4" title="Controles internos" onEdit={() => onJumpTo(4)}>
        <div className="review-grid">
          <div className="span-2">
            <div className="rk">Controles confirmados</div>
            <div className="rv" style={{display:'flex', alignItems:'baseline', gap:8}}>
              <span style={{fontSize:28, fontWeight:600, letterSpacing:'-0.02em', fontVariantNumeric:'tabular-nums'}}>
                {ctrlYes}<span style={{color:'var(--gray)', fontSize:18, fontWeight:500}}>/{ctrlTotal}</span>
              </span>
              <Pill tone={ctrlYes >= 4 ? 'accent' : ctrlYes >= 2 ? 'warn' : 'danger'} dot>
                {ctrlYes >= 4 ? 'Bom nível' : ctrlYes >= 2 ? 'Atenção' : 'Insuficiente'}
              </Pill>
            </div>
          </div>
          {CONTROLES_ADV.map(c => {
            const v = (state.controles || {})[c.id];
            return (
              <div key={c.id}>
                <div className="rk" style={{textTransform:'none', letterSpacing:0, color:'var(--ink-3)', fontSize:12}}>{c.q}</div>
                <div className="rv" style={{
                  color: v === 'sim' ? 'oklch(0.45 0.13 155)' : v === 'nao' ? 'oklch(0.50 0.18 25)' : 'var(--gray)',
                  fontWeight: 600, fontSize: 13, marginTop: 2,
                }}>
                  {v === 'sim' ? '✓ Sim' : v === 'nao' ? '✗ Não' : v === 'na' ? '— N/A' : '—'}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card num="5" title="Limites & Condições comerciais" onEdit={() => onJumpTo(5)}>
        <div className="review-grid">
          <div className="span-2">
            <div className="rk">Limites de garantia</div>
            <div className="rv" style={{marginTop:6, display:'flex', flexDirection:'column', gap:4}}>
              {(state.limites || []).map((l, i) => {
                const moeda = MOEDAS.find(m => m.id === l.moeda)?.sym || 'R$';
                return (
                  <div key={i} className="t-num" style={{fontSize:14}}>
                    <strong>Opção {i + 1}:</strong> {moeda} {l.valor}
                    <span style={{color:'var(--gray)', fontWeight:400, marginLeft:8}}>
                      · Franquia {l.franquia === '5pct' ? '5%' : l.franquia === '15pct' ? '15%' : '10%'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <div className="rk">Comissão</div>
            <div className="rv t-num">{state.comissao ?? 15}%</div>
          </div>
          <div>
            <div className="rk">Pagamento</div>
            <div className="rv">{({ avista:'À vista', 'parc-04':'4 parcelas', 'parc-06':'6 parcelas', 'parc-12':'12 parcelas' })[state.pagamento || 'parc-12']}</div>
          </div>
        </div>
      </Card>

      <div className="analyze-cta">
        <div>
          <h4>Tudo pronto para análise.</h4>
          <p>Ao enviar, a cotação será encaminhada para a mesa técnica de subscrição. Você receberá o retorno em até 48 horas úteis com a precificação para cada limite escolhido.</p>
        </div>
        <button className="btn btn-accent" onClick={onSubmit} disabled={submitting}>
          {submitting ? 'Enviando…' : <>Analisar <IconArrow size={16}/></>}
        </button>
      </div>
    </div>
  );
}

function Card({ num, title, onEdit, children }) {
  return (
    <div className="review-card">
      <div className="review-card-head">
        <h4><span className="stepnum">{num}</span>{title}</h4>
        <button className="edit" onClick={onEdit}>Editar <IconArrow size={12}/></button>
      </div>
      {children}
    </div>
  );
}

// ============================================================
// Validation per step
// ============================================================
function validateStep(idx, state) {
  switch (idx) {
    case 0: return !!state.produto;
    case 1: return !!state.tipo && !!state.modalidade;
    case 2: return !!state.clienteData && !!state.contatoNome && !!state.contatoEmail;
    case 3: return (state.especialidades || []).length >= 1 && !!state.fatPassado && !!state.fatProjetado;
    case 4: return CONTROLES_ADV.every(c => (state.controles || {})[c.id]);
    case 5: return (state.limites || []).length >= 1 && (state.limites || []).every(l => l.valor);
    case 6: return true;
    default: return false;
  }
}

function stepHint(idx, state) {
  switch (idx) {
    case 0: {
      const p = PRODUTOS.find(x => x.id === state.produto);
      return p ? p.name : null;
    }
    case 1: {
      const t = (TIPOS_POR_PRODUTO[state.produto] || []).find(x => x.id === state.tipo);
      const m = MODALIDADES.find(x => x.id === state.modalidade);
      return [t?.name, m?.id === 'novo' ? 'Novo' : m?.id === 'renovacao' ? 'Renovação' : null].filter(Boolean).join(' · ');
    }
    case 2: return state.clienteData?.nome_fantasia || null;
    case 3: {
      const n = (state.especialidades || []).length;
      return n > 0 ? `${n} área${n > 1 ? 's' : ''}` : null;
    }
    case 4: {
      const yes = Object.values(state.controles || {}).filter(v => v === 'sim').length;
      return yes > 0 ? `${yes}/${CONTROLES_ADV.length} controles` : null;
    }
    case 5: {
      const n = (state.limites || []).length;
      return n > 0 ? `${n} opção${n > 1 ? 'ões' : ''}` : null;
    }
    default: return null;
  }
}

// ============================================================
// Main wizard
// ============================================================
function NovaCotacaoScreen({ onCancel, onCompleted }) {
  const [stepIdx, setStepIdx] = React.useState(0);
  const [submitting, setSubmitting] = React.useState(false);
  const [state, _setState] = React.useState({
    produto: null,
    tipo: null,
    modalidade: null,
    cnpj: '',
    clienteData: null,
    contatoNome: '',
    contatoCargo: '',
    contatoEmail: '',
    contatoTel: '',
    especialidades: [],
    fatPassado: '',
    fatProjetado: '',
    profissionais: '',
    pctRelevante: '',
    controles: {},
    limites: [{ moeda:'BRL', valor:'5.000.000', franquia:'10pct' }],
    comissao: 15,
    vigencia: '',
    pagamento: 'parc-12',
  });
  const setState = (patch) => _setState(s => ({ ...s, ...patch }));

  const stepValid = validateStep(stepIdx, state);
  const isLast = stepIdx === STEPS.length - 1;
  const pct = Math.round(((stepIdx + (stepValid ? 1 : 0)) / STEPS.length) * 100);

  const goNext = () => {
    if (!stepValid) return;
    setStepIdx(i => Math.min(i + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goPrev = () => {
    setStepIdx(i => Math.max(i - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goTo = (i) => {
    if (i <= stepIdx || validateStep(i - 1, state)) {
      setStepIdx(i);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const submit = () => {
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); onCompleted && onCompleted(); }, 900);
  };

  const head = (() => {
    switch (stepIdx) {
      case 0: return { eyebrow:'Etapa 1 de 7', title:'Qual produto deseja cotar?', sub:'Selecione a linha de cobertura. Cada produto tem questionários e regras de subscrição específicos.' };
      case 1: return { eyebrow:'Etapa 2 de 7', title:'Tipo e modalidade', sub:'Refine o perfil do risco e indique se é uma nova contratação ou renovação vinda de outra seguradora.' };
      case 2: return { eyebrow:'Etapa 3 de 7', title:'Dados do cliente', sub:'Consultamos a base oficial pelo CNPJ e preenchemos os dados cadastrais automaticamente.' };
      case 3: return { eyebrow:'Etapa 4 de 7', title:'Perfil do risco', sub:'Áreas de atuação e indicadores financeiros usados pela subscrição para precificar a cobertura.' };
      case 4: return { eyebrow:'Etapa 5 de 7', title:'Controles internos', sub:'Práticas de governança da banca. Quanto mais controles, melhor a precificação tende a ficar.' };
      case 5: return { eyebrow:'Etapa 6 de 7', title:'Limites e condições comerciais', sub:'Indique até 3 opções de limite de garantia. Cada opção será precificada separadamente pela mesa técnica.' };
      case 6: return { eyebrow:'Etapa 7 de 7', title:'Resumo e envio', sub:'Confira os dados antes de enviar. Você pode editar qualquer etapa antes de submeter para análise.' };
      default: return {};
    }
  })();

  return (
    <div data-screen-label="04 Nova Cotação">
      <PageHead
        eyebrow="Cotações"
        title="Nova cotação"
        sub="Wizard guiado · 7 etapas. Os dados são salvos automaticamente."
        actions={
          <>
            <button className="btn btn-ghost" onClick={onCancel}>Cancelar e descartar</button>
            <button className="btn btn-outline"><IconDownload size={15}/>Salvar rascunho</button>
          </>
        }
      />

      <div className="wizard">
        {/* Side stepper */}
        <aside className="wz-side">
          <div className="wz-progress">
            <div className="wz-progress-head">
              <span className="t-eyebrow">Progresso</span>
              <span className="pct">{pct}%</span>
            </div>
            <div className="wz-bar"><span style={{width: pct + '%'}}/></div>
          </div>

          <div className="wz-progress">
            <div className="wz-progress-head" style={{marginBottom:14}}>
              <span className="t-eyebrow">Etapas</span>
              <span style={{fontSize:11, color:'var(--gray)'}}>{stepIdx + 1}/{STEPS.length}</span>
            </div>
            <div className="wz-steps">
              {STEPS.map((s, i) => {
                const done = i < stepIdx && validateStep(i, state);
                const isCur = i === stepIdx;
                const hint = stepHint(i, state);
                return (
                  <button key={s.id}
                          className={'wz-step' + (isCur ? ' is-current' : '') + (done ? ' is-done' : '')}
                          onClick={() => goTo(i)}>
                    <div className="wz-marker">
                      {done ? <IconCheck/> : (i + 1)}
                    </div>
                    <div className="wz-label">
                      <span className="wz-name">{s.name}</span>
                      <span className="wz-hint">{hint || s.hint}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mini summary card */}
          <div className="wz-summary">
            <h4>Resumo</h4>
            <SummaryRow k="Produto" v={PRODUTOS.find(p => p.id === state.produto)?.name}/>
            <SummaryRow k="Tipo" v={(TIPOS_POR_PRODUTO[state.produto] || []).find(t => t.id === state.tipo)?.name}/>
            <SummaryRow k="Modalidade" v={MODALIDADES.find(m => m.id === state.modalidade)?.name}/>
            <SummaryRow k="Cliente" v={state.clienteData?.nome_fantasia}/>
            <SummaryRow k="Limites" v={(state.limites || []).length > 0 ? `${state.limites.length} opç${state.limites.length > 1 ? 'ões' : 'ão'}` : null}/>
            <SummaryRow k="Comissão" v={state.comissao != null ? `${state.comissao}%` : null}/>
          </div>
        </aside>

        {/* Main panel */}
        <section className="wz-main">
          <div className="wz-main-head">
            <span className="t-eyebrow">{head.eyebrow}</span>
            <h2>{head.title}</h2>
            <p className="sub">{head.sub}</p>
          </div>
          <div className="wz-body">
            {stepIdx === 0 && <StepProduto state={state} setState={setState}/>}
            {stepIdx === 1 && <StepTipo state={state} setState={setState}/>}
            {stepIdx === 2 && <StepCliente state={state} setState={setState}/>}
            {stepIdx === 3 && <StepPerfil state={state} setState={setState}/>}
            {stepIdx === 4 && <StepControles state={state} setState={setState}/>}
            {stepIdx === 5 && <StepLimites state={state} setState={setState}/>}
            {stepIdx === 6 && <StepResumo state={state} onJumpTo={goTo} onSubmit={submit} submitting={submitting}/>}
          </div>
          {!isLast && (
            <div className="wz-foot">
              <span className="wz-foot-info">
                {stepValid
                  ? <span style={{display:'inline-flex', alignItems:'center', gap:6, color:'oklch(0.45 0.13 155)'}}><IconCheck size={12}/>Pronto para continuar</span>
                  : 'Preencha os campos obrigatórios para continuar'}
              </span>
              <div className="wz-foot-actions">
                <button className="btn btn-ghost" onClick={goPrev} disabled={stepIdx === 0}>← Voltar</button>
                <button className="btn btn-primary" onClick={goNext} disabled={!stepValid}>
                  Continuar <IconArrow size={14}/>
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function SummaryRow({ k, v }) {
  return (
    <div className="wz-summary-row">
      <span className="k">{k}</span>
      <span className={'v' + (v ? '' : ' dim')}>{v || 'não definido'}</span>
    </div>
  );
}

Object.assign(window, { NovaCotacaoScreen, StepResumo, validateStep });
