// FL Portal — Home screen

function HomeScreen({ onGo }) {
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  })();

  const sparkUp = [4, 6, 5, 8, 7, 10, 9, 12, 11, 14, 13, 16];
  const sparkDown = [16, 14, 15, 12, 13, 11, 10, 8, 9, 7, 5, 6];
  const sparkFlat = [9, 10, 8, 11, 9, 12, 10, 13, 11, 12, 10, 13];

  return (
    <>
      <PageHead
        eyebrow="Visão geral · Semana 21"
        title={`${greeting}, Rafael.`}
        sub="Você tem 3 cotações aguardando ação, 1 sinistro escalado e 12 apólices a vencer nos próximos 30 dias."
        actions={
          <>
            <button className="btn btn-outline"><IconDownload size={15}/>Exportar</button>
            <button className="btn btn-primary" onClick={() => onGo('nova-cotacao')}>
              <IconPlus size={15}/>Nova cotação
            </button>
          </>
        }
      />

      {/* Metrics */}
      <div className="metric-grid">
        <Metric
          label="Prêmio emitido (MTD)"
          currency="R$"
          value="42,8M"
          delta="+12,4%"
          caption="vs. mês anterior"
          sparkline={<Spark values={sparkUp} color="oklch(0.62 0.13 155)" fill="oklch(0.95 0.06 155 / 0.5)"/>}
        />
        <Metric
          label="Cotações ativas"
          value="148"
          delta="+8"
          caption="hoje"
          sparkline={<Spark values={sparkUp} color="var(--ink-3)" fill="rgba(20,20,22,0.05)"/>}
        />
        <Metric
          label="Hit ratio"
          value="38,2%"
          delta="-2,1pp"
          deltaTone="neg"
          caption="vs. trimestre"
          sparkline={<Spark values={sparkDown} color="oklch(0.58 0.18 25)" fill="oklch(0.96 0.05 25 / 0.5)"/>}
        />
        <Metric
          label="Sinistros abertos"
          value="7"
          delta="0"
          caption="estável"
          sparkline={<Spark values={sparkFlat} color="var(--ink-3)" fill="rgba(20,20,22,0.05)"/>}
        />
      </div>

      {/* Mid: chart + activity */}
      <div className="split-2">
        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>Prêmio por linha de negócio</h3>
              <div style={{fontSize:12, color:'var(--gray)', marginTop:2}}>Últimos 12 meses · em R$ milhões</div>
            </div>
            <div className="head-actions">
              <div className="tab-row">
                <button className="tab">12M</button>
                <button className="tab is-active">YTD</button>
                <button className="tab">QTD</button>
              </div>
              <button className="icon-btn" title="Mais"><IconMore size={16}/></button>
            </div>
          </div>
          <div className="chart-wrap">
            <PremiumChart />
            <div style={{display:'flex', gap:24, paddingTop:16, marginTop:8, borderTop:'1px solid var(--line)'}}>
              <LegendDot color="var(--ink)" label="D&O" val="R$ 184M"/>
              <LegendDot color="oklch(0.62 0.13 155)" label="E&O" val="R$ 96M"/>
              <LegendDot color="oklch(0.58 0.12 245)" label="Cyber" val="R$ 142M"/>
              <LegendDot color="var(--gray-2)" label="Crime" val="R$ 38M"/>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h3>Atividade recente</h3>
            <button className="tab">Ver tudo</button>
          </div>
          <div className="activity">
            {ACTIVITY.map((a, i) => (
              <div className="activity-item" key={i}>
                <div className={'activity-dot ' + a.tone}><a.Icon/></div>
                <div className="activity-body">
                  <div className="activity-title">{a.title}</div>
                  <div className="activity-meta">{a.meta}</div>
                </div>
                <div className="activity-time">{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: pending actions */}
      <div className="panel">
        <div className="panel-head">
          <div>
            <h3>Ações pendentes</h3>
            <div style={{fontSize:12, color:'var(--gray)', marginTop:2}}>Itens que aguardam você</div>
          </div>
          <div className="head-actions">
            <button className="btn btn-ghost" style={{height:32, padding:'0 10px', fontSize:13}}>
              <IconFilter size={14}/>Filtrar
            </button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th style={{paddingLeft:22}}>Item</th>
                <th>Cliente</th>
                <th>Tipo</th>
                <th>Prazo</th>
                <th className="t-num">Valor</th>
                <th className="right" style={{paddingRight:22}}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {PENDING.map((p, i) => (
                <tr key={i}>
                  <td style={{paddingLeft:22}}><span className="code">{p.id}</span></td>
                  <td><Client name={p.client} sub={p.sub} mono={p.mono}/></td>
                  <td><Pill tone={p.tone} dot>{p.type}</Pill></td>
                  <td>
                    <div style={{display:'flex', alignItems:'center', gap:6, fontSize:13}}>
                      <IconClock size={13}/>{p.deadline}
                    </div>
                  </td>
                  <td className="t-num"><strong>{p.value}</strong></td>
                  <td className="right" style={{paddingRight:22}}>
                    <button className="btn btn-outline" style={{height:32, fontSize:13, padding:'0 14px'}}>
                      {p.cta}<IconArrow size={13}/>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel-foot">
          <span>5 de 12 itens</span>
          <button className="tab">Ver todos os itens →</button>
        </div>
      </div>
    </>
  );
}

const ACTIVITY = [
  { tone:'green', Icon: IconCheck,    title:'Apólice #AP-29401 emitida',    meta:'Grupo Velaris · D&O · USD 25M',          time:'há 12min' },
  { tone:'info',  Icon: IconQuote,    title:'Cotação #FL-24819 atualizada', meta:'Mesa técnica solicitou documentação',      time:'há 38min' },
  { tone:'warn',  Icon: IconClaim,    title:'Sinistro #SN-1102 escalado',   meta:'Lider · E&O · prioridade alta',            time:'há 2h' },
  { tone:'green', Icon: IconPay,      title:'Pagamento recebido',           meta:'Cliente: Banco Atrium · R$ 2.146.000',    time:'há 3h' },
  { tone:'',      Icon: IconPolicy,   title:'Renovação iniciada',           meta:'Velaris Energias · vence 06 ago',          time:'há 5h' },
  { tone:'info',  Icon: IconBuilding, title:'Cliente cadastrado',           meta:'Norte Construtora · CNPJ verificado',      time:'ontem' },
];

const PENDING = [
  { id:'FL-24819', client:'Grupo Velaris Energias',  sub:'D&O · Risco renovação', mono:'GV', type:'Cotação',       tone:'accent',  deadline:'2h 14min',  value:'R$ 4,28M', cta:'Revisar' },
  { id:'FL-24802', client:'Banco Atrium Holdings',   sub:'E&O · Subscrição',      mono:'BA', type:'Aprovação',     tone:'warn',    deadline:'Hoje',      value:'R$ 1,92M', cta:'Aprovar' },
  { id:'AP-29388', client:'Norte Construtora S.A.',  sub:'Cyber · Endosso',       mono:'NC', type:'Endosso',       tone:'info',    deadline:'Amanhã',    value:'R$ 312K',  cta:'Aprovar' },
  { id:'SN-1102',  client:'Petrolux Refinaria',      sub:'D&O · Aviso de sinistro', mono:'PR', type:'Sinistro',     tone:'danger',  deadline:'Atrasado', value:'—',        cta:'Triagem' },
  { id:'FL-24770', client:'TerraVista Agro',         sub:'D&O · Nova proposta',   mono:'TV', type:'Cotação',       tone:'accent',  deadline:'2 dias',    value:'R$ 880K',  cta:'Cotar' },
];

function Client({ name, sub, mono }) {
  return (
    <div className="client">
      <div className="client-mono">{mono}</div>
      <div className="client-meta">
        <strong>{name}</strong>
        <small>{sub}</small>
      </div>
    </div>
  );
}

function LegendDot({ color, label, val }) {
  return (
    <div style={{display:'flex', alignItems:'center', gap:8}}>
      <span style={{width:8, height:8, borderRadius:2, background:color}}/>
      <span style={{fontSize:12, color:'var(--gray)'}}>{label}</span>
      <strong style={{fontSize:13, fontVariantNumeric:'tabular-nums'}}>{val}</strong>
    </div>
  );
}

// ----- Stacked bar chart, hand-built ------------------------------
function PremiumChart() {
  const months = ['Jun','Jul','Ago','Set','Out','Nov','Dez','Jan','Fev','Mar','Abr','Mai'];
  // (DOO, EO, Cyber, Crime) per month — synthetic, R$ M
  const data = [
    [14, 8, 11, 4], [16, 7, 12, 3], [13, 9, 13, 5], [15, 10, 11, 4],
    [17, 8, 14, 3], [19, 9, 15, 4], [22, 11, 16, 5], [16, 7, 12, 3],
    [18, 9, 13, 4], [20, 8, 14, 3], [24, 10, 16, 4], [26, 12, 18, 5],
  ];
  const colors = ['var(--ink)', 'oklch(0.62 0.13 155)', 'oklch(0.58 0.12 245)', 'var(--gray-2)'];
  const maxTotal = Math.max(...data.map(d => d.reduce((a,b)=>a+b,0)));
  const W = 760, H = 220, pad = { l: 36, r: 8, t: 12, b: 28 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const bw = innerW / data.length * 0.62;
  const step = innerW / data.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:'100%', height:220, display:'block'}}>
      {/* y grid */}
      {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
        const y = pad.t + innerH * (1 - t);
        const val = Math.round(maxTotal * t);
        return (
          <g key={i}>
            <line x1={pad.l} x2={W-pad.r} y1={y} y2={y} stroke="var(--line)" />
            <text x={pad.l - 8} y={y + 3} textAnchor="end" fontSize="10" fill="var(--gray)" fontFamily="var(--ff-mono)">{val}</text>
          </g>
        );
      })}
      {/* bars */}
      {data.map((segs, i) => {
        const x = pad.l + step * i + (step - bw) / 2;
        let yCursor = pad.t + innerH;
        return (
          <g key={i}>
            {segs.map((v, si) => {
              const h = (v / maxTotal) * innerH;
              yCursor -= h;
              const isLast = si === segs.length - 1;
              const isFirst = si === 0;
              return (
                <rect key={si} x={x} y={yCursor} width={bw} height={h}
                      fill={colors[si]}
                      rx={isLast ? 4 : 0}
                      ry={isLast ? 4 : 0}
                      style={{ /* round only top */ }} />
              );
            })}
            <text x={x + bw/2} y={H - 10} textAnchor="middle" fontSize="11" fill="var(--gray)">{months[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

Object.assign(window, { HomeScreen });
