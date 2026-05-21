// FL Portal — Nova Cotação · step components

// ============================================================
// Step 1 — Produto
// ============================================================
function StepProduto({ state, setState }) {
  return (
    <div className="opt-grid cols-2">
      {PRODUTOS.map(p => {
        const sel = state.produto === p.id;
        return (
          <button key={p.id} type="button"
                  className={'opt' + (sel ? ' is-selected' : '')}
                  onClick={() => setState({ produto: p.id, tipo: null /* reset downstream */ })}>
            <div className="opt-check"><IconCheck /></div>
            <div className="opt-icon"><p.Icon size={20}/></div>
            <div>
              <div className="opt-name">{p.name}</div>
              <div style={{fontSize:11, letterSpacing:'0.04em', textTransform:'uppercase', color:'var(--gray)', marginTop:2}}>{p.full}</div>
            </div>
            <p className="opt-desc">{p.desc}</p>
          </button>
        );
      })}
    </div>
  );
}

// ============================================================
// Step 2 — Tipo de risco + Modalidade
// ============================================================
function StepTipo({ state, setState }) {
  const tipos = TIPOS_POR_PRODUTO[state.produto] || [];
  return (
    <>
      <div className="group">
        <div className="group-label">Tipo de risco</div>
        <div className="group-hint">Selecione a categoria que melhor descreve a atividade do cliente.</div>
        <div className="opt-grid cols-2">
          {tipos.map(t => {
            const sel = state.tipo === t.id;
            return (
              <button key={t.id} type="button"
                      className={'opt compact' + (sel ? ' is-selected' : '')}
                      onClick={() => setState({ tipo: t.id })}>
                <div className="opt-icon"><IconBriefcase size={15}/></div>
                <div style={{minWidth:0}}>
                  <div className="opt-name">{t.name}</div>
                  <div style={{fontSize:11, color:'var(--gray)', marginTop:2}}>{t.desc}</div>
                </div>
                <div className="opt-check"><IconCheck /></div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="group">
        <div className="group-label">Tipo de seguro</div>
        <div className="opt-grid cols-2">
          {MODALIDADES.map(m => {
            const sel = state.modalidade === m.id;
            return (
              <button key={m.id} type="button"
                      className={'opt modality' + (sel ? ' is-selected' : '')}
                      onClick={() => setState({ modalidade: m.id })}>
                <div className="opt-check"><IconCheck /></div>
                <div className="opt-icon"><m.Icon size={22}/></div>
                <div className="opt-name">{m.name}</div>
                <p className="opt-desc">{m.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ============================================================
// Step 3 — Cliente (CNPJ + dados)
// ============================================================
function StepCliente({ state, setState }) {
  const [loading, setLoading] = React.useState(false);

  const formatCNPJ = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 14);
    return d
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  };

  const lookup = () => {
    const raw = (state.cnpj || '').replace(/\D/g, '');
    setLoading(true);
    setTimeout(() => {
      const data = CNPJ_MOCK[raw] || CNPJ_MOCK['12345678000190']; // fallback to demo
      setState({ clienteData: data });
      setLoading(false);
    }, 600);
  };

  return (
    <>
      <div className="group">
        <div className="group-label">CNPJ do cliente</div>
        <div className="group-hint">Informe o CNPJ. Os dados cadastrais serão preenchidos automaticamente.</div>
        <div className="cnpj-row">
          <input
            className="f-input t-mono"
            placeholder="00.000.000/0000-00"
            value={state.cnpj || ''}
            maxLength={18}
            onChange={(e) => setState({ cnpj: formatCNPJ(e.target.value) })}
            style={{maxWidth: 280, letterSpacing:'0.02em'}}
          />
          <button type="button"
                  className="btn btn-primary"
                  onClick={lookup}
                  disabled={loading || !(state.cnpj || '').replace(/\D/g,'').length}>
            {loading ? 'Consultando…' : 'Consultar CNPJ'}
          </button>
          <button type="button"
                  className="btn btn-ghost"
                  onClick={() => setState({ cnpj: '12.345.678/0001-90' })}
                  title="Preencher com CNPJ de exemplo">
            usar demo
          </button>
        </div>

        {state.clienteData && (
          <div className="cnpj-result">
            <div className="full">
              <div className="ck">Razão Social</div>
              <div className="cv" style={{fontSize:18, fontWeight:600, letterSpacing:'-0.012em'}}>{state.clienteData.razao_social}</div>
            </div>
            <div>
              <div className="ck">Nome Fantasia</div>
              <div className="cv">{state.clienteData.nome_fantasia}</div>
            </div>
            <div>
              <div className="ck">CNAE Principal</div>
              <div className="cv">{state.clienteData.cnae}</div>
            </div>
            <div>
              <div className="ck">Porte</div>
              <div className="cv">{state.clienteData.porte}</div>
            </div>
            <div>
              <div className="ck">Data de Abertura</div>
              <div className="cv">{state.clienteData.abertura}</div>
            </div>
            <div className="full">
              <div className="ck">Endereço completo</div>
              <div className="cv">{state.clienteData.endereco} · {state.clienteData.cidade} · CEP {state.clienteData.cep}</div>
            </div>
            <div className="full">
              <div className="ck">Composição</div>
              <div className="cv">{state.clienteData.socios}</div>
            </div>
          </div>
        )}
      </div>

      {state.clienteData && (
        <div className="group">
          <div className="group-label">Contato responsável</div>
          <div className="f-grid cols-2">
            <div className="f">
              <span className="f-label">Nome do responsável<span className="req">*</span></span>
              <input className="f-input" placeholder="Ex.: Dra. Helena Veloso"
                     value={state.contatoNome || ''}
                     onChange={(e) => setState({ contatoNome: e.target.value })}/>
            </div>
            <div className="f">
              <span className="f-label">Cargo</span>
              <input className="f-input" placeholder="Ex.: Sócia Administradora"
                     value={state.contatoCargo || ''}
                     onChange={(e) => setState({ contatoCargo: e.target.value })}/>
            </div>
            <div className="f">
              <span className="f-label">E-mail<span className="req">*</span></span>
              <input className="f-input" type="email" placeholder="contato@cliente.com.br"
                     value={state.contatoEmail || ''}
                     onChange={(e) => setState({ contatoEmail: e.target.value })}/>
            </div>
            <div className="f">
              <span className="f-label">Telefone</span>
              <input className="f-input" placeholder="(11) 0000-0000"
                     value={state.contatoTel || ''}
                     onChange={(e) => setState({ contatoTel: e.target.value })}/>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ============================================================
// Step 4 — Perfil do risco (Especialidades + Faturamento)
// ============================================================
function StepPerfil({ state, setState }) {
  const espec = state.especialidades || [];
  const toggle = (id) => {
    const next = espec.includes(id) ? espec.filter(x => x !== id) : [...espec, id];
    setState({ especialidades: next });
  };

  const onMoney = (key) => (e) => {
    const raw = e.target.value.replace(/\D/g, '');
    if (!raw) { setState({ [key]: '' }); return; }
    const n = parseInt(raw, 10);
    setState({ [key]: n.toLocaleString('pt-BR') });
  };

  return (
    <>
      <div className="group">
        <div className="group-label">Áreas de especialidade</div>
        <div className="group-hint">Selecione todas as áreas em que a banca atua. Mínimo de 1.</div>
        <div className="chip-grid">
          {ESPECIALIDADES_ADV.map(e => {
            const on = espec.includes(e.id);
            return (
              <button key={e.id} type="button"
                      className={'chip-opt' + (on ? ' is-on' : '')}
                      onClick={() => toggle(e.id)}>
                <span className="cbox"><IconCheck /></span>
                {e.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="group">
        <div className="group-label">Faturamento</div>
        <div className="group-hint">Valores aproximados em reais — usados para cálculo de exposição.</div>
        <div className="f-grid cols-2">
          <div className="f">
            <span className="f-label">Últimos 12 meses<span className="req">*</span></span>
            <div className="f-wrap">
              <span className="f-prefix">R$</span>
              <input className="f-input with-prefix t-num"
                     placeholder="0,00"
                     value={state.fatPassado || ''}
                     onChange={onMoney('fatPassado')}/>
            </div>
            <span className="f-hint">Faturamento bruto realizado.</span>
          </div>
          <div className="f">
            <span className="f-label">Projetado · próximos 12 meses<span className="req">*</span></span>
            <div className="f-wrap">
              <span className="f-prefix">R$</span>
              <input className="f-input with-prefix t-num"
                     placeholder="0,00"
                     value={state.fatProjetado || ''}
                     onChange={onMoney('fatProjetado')}/>
            </div>
            <span className="f-hint">Projeção realista para o período de cobertura.</span>
          </div>
          <div className="f">
            <span className="f-label">Número de profissionais</span>
            <input className="f-input t-num" placeholder="Ex.: 22"
                   value={state.profissionais || ''}
                   onChange={(e) => setState({ profissionais: e.target.value.replace(/\D/g, '') })}/>
            <span className="f-hint">Sócios + advogados associados.</span>
          </div>
          <div className="f">
            <span className="f-label">% de receita em causas relevantes</span>
            <div className="f-wrap">
              <input className="f-input with-suffix t-num" placeholder="Ex.: 18"
                     value={state.pctRelevante || ''}
                     onChange={(e) => setState({ pctRelevante: e.target.value.replace(/\D/g, '') })}/>
              <span className="f-suffix">%</span>
            </div>
            <span className="f-hint">Causas acima de R$ 5M de valor envolvido.</span>
          </div>
        </div>
      </div>
    </>
  );
}

// ============================================================
// Step 5 — Controles internos
// ============================================================
function StepControles({ state, setState }) {
  const controles = state.controles || {};
  const setOne = (id, val) => setState({ controles: { ...controles, [id]: val } });
  return (
    <div className="yn-list">
      {CONTROLES_ADV.map(c => {
        const v = controles[c.id];
        return (
          <div className="yn-row" key={c.id}>
            <div className="yn-q">{c.q}<small>{c.hint}</small></div>
            <div className="yn-toggle">
              <button className={v === 'sim' ? 'is-on' : ''} onClick={() => setOne(c.id, 'sim')}>Sim</button>
              <button className={v === 'nao' ? 'is-on no' : ''} onClick={() => setOne(c.id, 'nao')}>Não</button>
              <button className={v === 'na' ? 'is-on' : ''} onClick={() => setOne(c.id, 'na')}>N/A</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// Step 6 — Limites & Condições
// ============================================================
const LIMITE_OPCOES = [
  '1.000.000', '2.000.000', '5.000.000', '10.000.000', '15.000.000',
  '20.000.000', '25.000.000', '50.000.000', '100.000.000',
];
const MOEDAS = [
  { id:'BRL', sym:'R$' },
  { id:'USD', sym:'US$' },
  { id:'EUR', sym:'€' },
];

function StepLimites({ state, setState }) {
  const limites = state.limites || [{ moeda:'BRL', valor:'5.000.000' }];
  const setLim = (i, patch) => {
    const next = limites.map((l, idx) => idx === i ? { ...l, ...patch } : l);
    setState({ limites: next });
  };
  const addLim = () => {
    if (limites.length >= 3) return;
    setState({ limites: [...limites, { moeda:'BRL', valor:'10.000.000' }] });
  };
  const rmLim = (i) => setState({ limites: limites.filter((_, idx) => idx !== i) });

  return (
    <>
      <div className="group">
        <div className="group-label">Limite de garantia desejado</div>
        <div className="group-hint">Cadastre até 3 opções. A mesa técnica irá precificar cada limite separadamente.</div>
        <div className="limit-list">
          {limites.map((l, i) => (
            <div className="limit-row" key={i}>
              <div className="ln">{i + 1}</div>
              <div style={{display:'flex', alignItems:'center', gap:8}}>
                <select className="f-input" style={{width: 90}}
                        value={l.moeda}
                        onChange={(e) => setLim(i, { moeda: e.target.value })}>
                  {MOEDAS.map(m => <option key={m.id} value={m.id}>{m.sym}</option>)}
                </select>
                <input className="f-input t-num" style={{flex:1}}
                       list="limit-suggestions"
                       value={l.valor}
                       onChange={(e) => setLim(i, { valor: e.target.value })}/>
              </div>
              <select className="f-input"
                      value={l.franquia || '10pct'}
                      onChange={(e) => setLim(i, { franquia: e.target.value })}>
                <option value="5pct">Franquia 5%</option>
                <option value="10pct">Franquia 10%</option>
                <option value="15pct">Franquia 15%</option>
              </select>
              <button className="rm" disabled={limites.length <= 1} onClick={() => rmLim(i)} aria-label="Remover">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12M6 18 18 6"/></svg>
              </button>
            </div>
          ))}
          <datalist id="limit-suggestions">
            {LIMITE_OPCOES.map(v => <option key={v} value={v}/>)}
          </datalist>
        </div>
        <button className="limit-add" disabled={limites.length >= 3} onClick={addLim}>
          <IconPlus size={14}/> Adicionar opção de limite {limites.length >= 3 && '(máx. 3)'}
        </button>
      </div>

      <div className="group">
        <div className="group-label">Condições comerciais</div>
        <div className="slider-wrap">
          <div className="slider-head">
            <div>
              <div className="t-eyebrow" style={{color:'var(--gray)'}}>Comissão de corretagem</div>
              <div className="slider-val">{state.comissao ?? 15}<small>%</small></div>
            </div>
            <div className="slider-meta">Padrão de mercado: 12% – 20%</div>
          </div>
          <input
            type="range"
            className="slider"
            min="0" max="30" step="0.5"
            value={state.comissao ?? 15}
            onChange={(e) => setState({ comissao: parseFloat(e.target.value) })}
          />
          <div className="slider-ticks">
            <span>0%</span><span>5%</span><span>10%</span><span>15%</span><span>20%</span><span>25%</span><span>30%</span>
          </div>
        </div>

        <div className="f-grid cols-2" style={{marginTop:20}}>
          <div className="f">
            <span className="f-label">Vigência desejada</span>
            <input className="f-input" type="text" placeholder="dd/mm/aaaa"
                   value={state.vigencia || ''}
                   onChange={(e) => setState({ vigencia: e.target.value })}/>
          </div>
          <div className="f">
            <span className="f-label">Forma de pagamento</span>
            <select className="f-input"
                    value={state.pagamento || 'parc-12'}
                    onChange={(e) => setState({ pagamento: e.target.value })}>
              <option value="avista">À vista</option>
              <option value="parc-04">4 parcelas</option>
              <option value="parc-06">6 parcelas</option>
              <option value="parc-12">12 parcelas</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, {
  StepProduto, StepTipo, StepCliente, StepPerfil, StepControles, StepLimites,
  LIMITE_OPCOES, MOEDAS,
});
