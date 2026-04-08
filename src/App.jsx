import './App.css'

function App() {
  const skills = [
    { icon: '⚙️', label: 'Git & GitHub' },
    { icon: '🌿', label: 'Branches' },
    { icon: '🚀', label: 'CI/CD' },
    { icon: '☁️', label: 'Vercel Deploy' },
  ]

  const flow = [
    { branch: 'dev', color: '#4ade80', desc: 'Desenvolvimento ativo' },
    { branch: 'test', color: '#facc15', desc: 'Validação e testes' },
    { branch: 'main', color: '#60a5fa', desc: 'Produção estável' },
  ]

  return (
    <div className="container">
      <div className="noise" />
      <header>
        <div className="badge">DevOps • 5° Período</div>
        <h1>Atividade <span>01</span></h1>
        <p className="subtitle">Versionamento com Git, Branches e Deploy na Vercel</p>
      </header>

      <section className="section">
        <h2>Fluxo de Ambientes</h2>
        <div className="flow">
          {flow.map((item, i) => (
            <div key={item.branch} className="flow-step">
              <div className="flow-card" style={{ '--accent': item.color }}>
                <code>{item.branch}</code>
                <p>{item.desc}</p>
              </div>
              {i < flow.length - 1 && <span className="arrow">→</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Tecnologias</h2>
        <div className="skills">
          {skills.map(s => (
            <div key={s.label} className="skill-chip">
              <span>{s.icon}</span> {s.label}
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>UNIPAR • 2025 • DevOps</p>
      </footer>
    </div>
  )
}

export default App
