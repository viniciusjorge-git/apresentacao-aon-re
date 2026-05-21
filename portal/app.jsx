// FL Portal — App root

function App() {
  const [authed, setAuthed] = React.useState(false);
  const [route, setRoute] = React.useState('home');
  const [toast, setToast] = React.useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  if (!authed) {
    return (
      <LoginScreen onSubmit={() => { setAuthed(true); setRoute('home'); }}/>
    );
  }

  const crumb = (() => {
    if (route === 'nova-cotacao') return ['Cotações', 'Nova cotação'];
    const item = NAV_ITEMS.find(i => i.id === route);
    return [item ? item.label : 'Home'];
  })();

  const sideActive = route === 'nova-cotacao' ? 'cotacoes' : route;

  return (
    <div className="app">
      <Sidebar
        active={sideActive}
        onSelect={setRoute}
        onLogout={() => setAuthed(false)}
      />
      <main className="canvas" data-screen-label={`02 ${crumb[crumb.length - 1]}`}>
        <Topbar crumb={crumb}/>
        {route === 'home' && <HomeScreen onGo={setRoute}/>}
        {route === 'cotacoes' && <CotacoesScreen onOpenWizard={() => setRoute('nova-cotacao')}/>}
        {route === 'nova-cotacao' && (
          <NovaCotacaoScreen
            onCancel={() => setRoute('cotacoes')}
            onCompleted={() => {
              setRoute('cotacoes');
              showToast('Cotação enviada para análise · mesa técnica notificada');
            }}
          />
        )}
        {route === 'dashboard'   && <PlaceholderScreen title="Dashboard"     sub="Indicadores consolidados de pipeline, performance e exposição."/>}
        {route === 'apolices'    && <PlaceholderScreen title="Apólices"      sub="Apólices emitidas, endossos, renovações e documentos."/>}
        {route === 'pagamentos'  && <PlaceholderScreen title="Pagamentos"    sub="Cobranças, conciliação financeira e repasses às corretoras."/>}
        {route === 'sinistros'   && <PlaceholderScreen title="Sinistros"     sub="Avisos, regulação, reservas técnicas e pagamentos de sinistros."/>}
        {route === 'configuracoes' && <PlaceholderScreen title="Configurações" sub="Usuários, permissões, integrações e parâmetros de subscrição."/>}
      </main>
      {toast && <div className="toast"><IconCheck size={14}/>{toast}</div>}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
