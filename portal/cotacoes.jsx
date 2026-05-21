// FL Portal — Cotações screen

const QUOTES = [
  { id:'FL-24819', client:'Grupo Velaris Energias S.A.',  segm:'Energia', mono:'GV', product:'D&O',   limit:'USD 25M',   premium:'R$ 4.280.000', insurers:3, status:'analise',   created:'19 mai · 14:22', deadline:'2h 14min', subscritor:'R. Camargo' },
  { id:'FL-24802', client:'Banco Atrium Holdings',         segm:'Financeiro', mono:'BA', product:'E&O',  limit:'R$ 80M',   premium:'R$ 1.920.000', insurers:4, status:'aprov',     created:'18 mai · 09:11', deadline:'Hoje',     subscritor:'M. Aragão' },
  { id:'FL-24788', client:'Petrolux Refinaria',            segm:'Energia', mono:'PR', product:'D&O',     limit:'USD 50M',  premium:'R$ 6.140.000', insurers:5, status:'enviada',   created:'17 mai · 17:48', deadline:'4 dias',   subscritor:'R. Camargo' },
  { id:'FL-24770', client:'TerraVista Agro',               segm:'Agro', mono:'TV', product:'D&O',         limit:'R$ 15M',   premium:'R$ 880.000',   insurers:2, status:'rascunho',  created:'17 mai · 11:02', deadline:'2 dias',   subscritor:'L. Tavares' },
  { id:'FL-24755', client:'Norte Construtora S.A.',        segm:'Infra', mono:'NC', product:'Cyber',      limit:'R$ 30M',   premium:'R$ 1.560.000', insurers:6, status:'analise',   created:'16 mai · 16:30', deadline:'1 dia',    subscritor:'M. Aragão' },
  { id:'FL-24744', client:'Mediterrâneo Logística',        segm:'Logística', mono:'ML', product:'E&O',   limit:'R$ 25M',   premium:'R$ 1.140.000', insurers:3, status:'emitida',   created:'15 mai · 10:14', deadline:'—',        subscritor:'R. Camargo' },
  { id:'FL-24721', client:'Atlas Mineração',               segm:'Mineração', mono:'AM', product:'D&O',   limit:'USD 100M', premium:'R$ 12.400.000',insurers:7, status:'analise',   created:'14 mai · 18:55', deadline:'3 dias',   subscritor:'P. Yamada' },
  { id:'FL-24710', client:'Clinipulse Saúde',              segm:'Saúde', mono:'CS', product:'Cyber',     limit:'R$ 20M',   premium:'R$ 980.000',   insurers:4, status:'rascunho',  created:'14 mai · 09:30', deadline:'7 dias',   subscritor:'L. Tavares' },
  { id:'FL-24698', client:'Velocità Tech Holdings',        segm:'Tech', mono:'VT', product:'D&O+Cyber', limit:'USD 15M',  premium:'R$ 2.840.000', insurers:5, status:'recusada',  created:'13 mai · 14:00', deadline:'—',        subscritor:'M. Aragão' },
];

const STATUS_MAP = {
  rascunho: { label: 'Rascunho',     tone: 'neutral' },
  analise:  { label: 'Em análise',   tone: 'accent'  },
  enviada:  { label: 'Enviada',      tone: 'info'    },
  aprov:    { label: 'Aprovação',    tone: 'warn'    },
  emitida:  { label: 'Emitida',      tone: 'accent'  },
  recusada: { label: 'Recusada',     tone: 'danger'  },
};

const FILTERS = [
  { id:'all',      label:'Todas',      count: 148 },
  { id:'rascunho', label:'Rascunho',   count: 9 },
  { id:'analise',  label:'Em análise', count: 14 },
  { id:'enviada',  label:'Enviada',    count: 32 },
  { id:'aprov',    label:'Aprovação',  count: 6 },
  { id:'emitida',  label:'Emitidas',   count: 84 },
  { id:'recusada', label:'Recusadas',  count: 3 },
];

function CotacoesScreen({ onOpenWizard }) {
  const [filter, setFilter] = React.useState('all');
  const visible = filter === 'all' ? QUOTES : QUOTES.filter(q => q.status === filter);

  const sparkAccent = [4, 6, 5, 8, 7, 10, 9, 12, 11, 14, 13, 16];
  const sparkInfo   = [10, 12, 11, 14, 13, 12, 14, 13, 16, 15, 18, 17];

  return (
    <>
      <PageHead
        eyebrow="Pipeline · Maio 2026"
        title="Cotações"
        sub="Acompanhe propostas, prazos e o andamento da análise técnica."
        actions={
          <>
            <button className="btn btn-outline"><IconUpload size={15}/>Importar</button>
            <button className="btn btn-outline"><IconDownload size={15}/>Exportar</button>
            <button className="btn btn-accent" onClick={onOpenWizard}>
              <IconPlus size={15}/>Nova cotação
            </button>
          </>
        }
      />

      {/* Métricas */}
      <div className="metric-grid">
        <Metric
          label="Cotações ativas"
          value="148"
          delta="+8 hoje"
          caption="22 vencendo em 48h"
          sparkline={<Spark values={sparkAccent} color="oklch(0.62 0.13 155)" fill="oklch(0.95 0.06 155 / 0.5)"/>}
        />
        <Metric
          label="Prêmio em pipeline"
          currency="R$"
          value="184,2M"
          delta="+18,6%"
          caption="vs. mês anterior"
          sparkline={<Spark values={sparkInfo} color="oklch(0.58 0.12 245)" fill="oklch(0.95 0.05 245 / 0.5)"/>}
        />
        <Metric
          label="Tempo médio de resposta"
          value="2,4 dias"
          delta="-0,6d"
          caption="meta: 3 dias"
          sparkline={<Spark values={[16,14,13,12,11,10,9,9,8,7,7,6]} color="oklch(0.62 0.13 155)" fill="oklch(0.95 0.06 155 / 0.5)"/>}
        />
        <Metric
          label="Hit ratio (30d)"
          value="38,2%"
          delta="-2,1pp"
          deltaTone="neg"
          caption="vs. trimestre"
          sparkline={<Spark values={[14,15,13,16,14,13,12,13,11,12,10,11]} color="oklch(0.58 0.18 25)" fill="oklch(0.96 0.05 25 / 0.5)"/>}
        />
      </div>

      {/* Lista */}
      <div className="panel">
        <div className="filters">
          {FILTERS.map(f => (
            <button
              key={f.id}
              className={'filter-chip' + (filter === f.id ? ' is-active' : '')}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span style={{
                opacity: filter === f.id ? 0.7 : 1,
                fontVariantNumeric:'tabular-nums',
                fontWeight:600,
                fontSize:12,
              }}>{f.count}</span>
            </button>
          ))}
          <span className="filter-spacer"/>
          <button className="filter-chip"><IconCalendar size={12}/>Últimos 30 dias<IconDown size={12}/></button>
          <button className="filter-chip"><IconFilter size={12}/>Mais filtros</button>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th style={{paddingLeft:22, width:110}}>Nº</th>
                <th>Cliente</th>
                <th>Produto</th>
                <th>Limite</th>
                <th className="t-num">Prêmio</th>
                <th>Status</th>
                <th>Prazo</th>
                <th>Subscritor</th>
                <th className="right" style={{paddingRight:22, width:60}}></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((q, i) => {
                const s = STATUS_MAP[q.status];
                return (
                  <tr key={q.id}>
                    <td style={{paddingLeft:22}}><span className="code">{q.id}</span></td>
                    <td><Client name={q.client} sub={q.segm} mono={q.mono}/></td>
                    <td>
                      <span style={{fontSize:13, fontWeight:500}}>{q.product}</span>
                    </td>
                    <td><span className="t-mono" style={{fontSize:13}}>{q.limit}</span></td>
                    <td className="t-num"><strong>{q.premium}</strong></td>
                    <td><Pill tone={s.tone} dot>{s.label}</Pill></td>
                    <td>
                      <div style={{display:'flex', alignItems:'center', gap:6, fontSize:13,
                                   color: q.deadline === 'Atrasado' ? 'oklch(0.55 0.18 25)' :
                                          q.deadline === 'Hoje' ? 'oklch(0.45 0.14 75)' : 'var(--ink-2)'}}>
                        {q.deadline !== '—' && <IconClock size={13}/>}
                        {q.deadline}
                      </div>
                    </td>
                    <td><span style={{fontSize:13, color:'var(--ink-2)'}}>{q.subscritor}</span></td>
                    <td className="right" style={{paddingRight:22}}>
                      <button className="icon-btn" style={{width:32, height:32, border:'none', background:'transparent'}}>
                        <IconMore size={16}/>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="panel-foot">
          <span>{visible.length} de {filter === 'all' ? 148 : visible.length} cotações</span>
          <div style={{display:'flex', alignItems:'center', gap:6}}>
            <button className="filter-chip" style={{height:28, fontSize:12, padding:'0 10px'}}>Anterior</button>
            <span style={{padding:'0 10px', fontSize:13, fontVariantNumeric:'tabular-nums'}}>1 / 17</span>
            <button className="filter-chip" style={{height:28, fontSize:12, padding:'0 10px'}}>Próxima</button>
          </div>
        </div>
      </div>
    </>
  );
}

// Inline "dots" mini-viz showing how many insurers are engaged + responded
function InsurersBar({ count }) {
  const total = 8;
  return (
    <div style={{display:'flex', alignItems:'center', gap:8}}>
      <div style={{display:'flex', gap:3}}>
        {Array.from({length: total}).map((_, i) => (
          <span key={i} style={{
            width:6, height:14, borderRadius:2,
            background: i < count ? 'var(--ink)' : 'var(--paper-2)',
            border: i < count ? 'none' : '1px solid var(--line)',
          }}/>
        ))}
      </div>
      <span style={{fontSize:12, color:'var(--gray)', fontVariantNumeric:'tabular-nums'}}>{count}/{total}</span>
    </div>
  );
}

// Placeholder for other menu items
function PlaceholderScreen({ title, sub }) {
  return (
    <>
      <PageHead
        title={title}
        sub={sub}
      />
      <div className="placeholder">
        <h2>{title}</h2>
        <p>Esta seção faz parte do escopo do protótipo — telas detalhadas serão desenhadas em uma próxima rodada.</p>
      </div>
    </>
  );
}

Object.assign(window, { CotacoesScreen, PlaceholderScreen });
