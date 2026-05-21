// FL Portal — Login screen

function LoginScreen({ onSubmit }) {
  const [email, setEmail] = React.useState('rafael.camargo@flportal.com');
  const [pass, setPass] = React.useState('••••••••••');
  const [show, setShow] = React.useState(false);
  const [remember, setRemember] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onSubmit(); }, 700);
  };

  return (
    <div className="login" data-screen-label="01 Login">
      {/* LEFT — form */}
      <div className="login-left">
        <div className="login-brand">
          <div className="brand-mark"><span style={{position:'relative'}}>FL</span></div>
          <div className="brand-name">
            <strong>FL Portal</strong>
            <small>Financial Lines · Subscrição e Emissão</small>
          </div>
        </div>

        <div className="login-form-wrap">
          <span className="eyebrow">Acesso · v2.4</span>
          <h1>Bem-vindo<br/>de volta.</h1>
          <p className="sub">Entre com suas credenciais corporativas para acessar cotações, apólices e sinistros.</p>

          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="email">E-mail corporativo</label>
              <input id="email" className="input" type="email" value={email}
                     onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>

            <div className="field">
              <div className="field-row">
                <label htmlFor="pass">Senha</label>
                <a href="#">Esqueci minha senha</a>
              </div>
              <div style={{position:'relative'}}>
                <input id="pass" className="input" type={show ? 'text' : 'password'}
                       value={pass} onChange={(e) => setPass(e.target.value)}
                       style={{ paddingRight: 44 }} />
                <button type="button"
                        onClick={() => setShow(s => !s)}
                        style={{position:'absolute', right:8, top:'50%', transform:'translateY(-50%)',
                                width:32, height:32, display:'grid', placeItems:'center',
                                color:'var(--gray)', borderRadius:8}}
                        aria-label={show ? 'Esconder senha' : 'Mostrar senha'}>
                  {show ? <IconEyeOff size={16}/> : <IconEye size={16}/>}
                </button>
              </div>
            </div>

            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', margin:'6px 0 28px'}}>
              <label className="checkbox">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Manter sessão neste dispositivo
              </label>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{width:'100%'}} disabled={loading}>
              {loading ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.25)" strokeWidth="2"/>
                    <path d="M14 8a6 6 0 0 0-6-6" stroke="white" strokeWidth="2" strokeLinecap="round">
                      <animateTransform attributeName="transform" type="rotate" from="0 8 8" to="360 8 8" dur="0.8s" repeatCount="indefinite"/>
                    </path>
                  </svg>
                  Autenticando…
                </>
              ) : (
                <>Entrar <IconArrow size={16}/></>
              )}
            </button>

            <div style={{display:'flex', alignItems:'center', gap:12, margin:'24px 0'}}>
              <span className="hairline" style={{flex:1}}/>
              <span style={{fontSize:11, color:'var(--gray)', letterSpacing:'0.14em', textTransform:'uppercase'}}>ou</span>
              <span className="hairline" style={{flex:1}}/>
            </div>

            <button type="button" className="btn btn-outline" style={{width:'100%', height:48}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2 4 6v6c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V6z" stroke="currentColor" strokeWidth="1.6"/>
                <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Continuar com SSO corporativo
            </button>
          </form>

          <div className="login-foot">
            Primeiro acesso? <a href="#">Solicite credenciais ao administrador →</a>
          </div>
        </div>

        <div className="login-meta-row">
          <span>© 2026 FL Portal · Todos os direitos reservados</span>
          <span style={{display:'flex', gap:18}}>
            <a href="#">Privacidade</a>
            <a href="#">Termos</a>
            <a href="#">Status</a>
          </span>
        </div>
      </div>

      {/* RIGHT — visual */}
      <div className="login-right">
        <div className="lr-grid" />

        <div>
          <span className="lr-eyebrow">Maio · 2026 · ao vivo</span>
          <h2 className="lr-headline">
            Subscrição inteligente.<br/>
            <em>Operação fluida.</em>
          </h2>
        </div>

        {/* Floating ticker of recent quotes */}
        <TickerStream />

        <div style={{display:'flex', alignItems:'center', gap:10, fontSize:12, opacity:0.55, letterSpacing:'0.04em', position:'relative', zIndex:2}}>
          <span style={{width:6, height:6, borderRadius:'50%', background:'oklch(0.75 0.18 155)', boxShadow:'0 0 8px oklch(0.75 0.18 155)'}}/>
          <span style={{textTransform:'uppercase', letterSpacing:'0.18em', fontSize:11}}>Feed em tempo real · pipeline de subscrição</span>
        </div>
      </div>
    </div>
  );
}

// Ticker stream — floats upwards continuously
function TickerStream() {
  const items = [
    { code:'D&O',   client:'Grupo Velaris Energias S.A.',  sub:'Renovação · Energia',         prem:'R$ 4,28M',  delta:'+2,4', up:true,  status:'Em análise',    tone:'' },
    { code:'E&O',   client:'Velaris Advogados S/S',         sub:'Novo · Advocacia tributária', prem:'R$ 412K',   delta:'+0,8', up:true,  status:'Cotada',         tone:'cool' },
    { code:'Cyber', client:'Norte Construtora S.A.',        sub:'Endosso · Infra',             prem:'R$ 1,56M',  delta:'-1,2', up:false, status:'Em análise',    tone:'' },
    { code:'RC G.', client:'Mediterrâneo Logística',        sub:'Renovação · Logística',       prem:'R$ 1,14M',  delta:'+3,1', up:true,  status:'Emitida',        tone:'' },
    { code:'D&O',   client:'Banco Atrium Holdings',         sub:'Novo · Financeiro',           prem:'R$ 1,92M',  delta:'+1,6', up:true,  status:'Aprovação',     tone:'warn' },
    { code:'Cyber', client:'Clinipulse Saúde',              sub:'Renovação · Healthtech',      prem:'R$ 980K',   delta:'-0,4', up:false, status:'Em análise',    tone:'' },
    { code:'E&O',   client:'Audit Lyra Contadores',         sub:'Novo · Auditoria',            prem:'R$ 286K',   delta:'+0,5', up:true,  status:'Cotada',         tone:'cool' },
    { code:'D&O',   client:'Atlas Mineração',               sub:'Renovação · Mineração',       prem:'R$ 12,4M',  delta:'+4,2', up:true,  status:'Em análise',    tone:'' },
  ];

  return (
    <div className="lr-stream">
      <div className="lr-stream-inner">
        {[...items, ...items].map((it, i) => (
          <div className="tk-card" key={i}>
            <div className="tk-row1">
              <span className="tk-code">{it.code}</span>
              <span className={'tk-status ' + (it.tone || '')}>
                <span className="pulse"/>{it.status}
              </span>
            </div>
            <div>
              <div className="tk-title">{it.client}</div>
              <div className="tk-sub">{it.sub}</div>
            </div>
            <div className="tk-foot">
              <span className="tk-prem"><small>Prêmio</small>{it.prem}</span>
              <span className={'tk-delta ' + (it.up ? 'up' : 'down')}>
                <svg viewBox="0 0 12 12" fill="none">
                  {it.up
                    ? <path d="M3 7.5 6 4.5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    : <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>}
                </svg>
                {it.delta}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { LoginScreen });
