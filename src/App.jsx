import { useState } from 'react'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Card from './components/Card'
import Alert from './components/Alert'

function SectionHeading({ number, title, note }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-studio-lime">{number}</span>
        <h2 className="text-lg font-semibold tracking-tight text-white">{title}</h2>
      </div>
      {note && <p className="text-xs text-zinc-500">{note}</p>}
    </div>
  )
}

export default function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [activeAlert, setActiveAlert] = useState('success')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-studio-bg text-zinc-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,245,106,0.08),transparent_35%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-12">
        <nav className="mb-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-studio-lime text-sm font-black text-zinc-950">U</span>
            UI<span className="text-studio-lime">STUDIO</span>
          </a>
          <div className="flex items-center gap-2">
            <Badge variant="success" dot>Online</Badge>
            <span className="hidden font-mono text-[10px] text-zinc-600 sm:block">REACT / TAILWIND</span>
          </div>
        </nav>

        <header className="mb-16 max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-studio-lime">Design system · Entregável 2</p>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl">Peças pequenas.<br /><span className="text-zinc-500">Experiências melhores.</span></h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">Uma biblioteca de componentes React reutilizáveis, estilizados com Tailwind CSS e personalizados por meio de props.</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Badge variant="info">React</Badge><Badge variant="success">Tailwind CSS</Badge><Badge variant="neutral">Componentes reutilizáveis</Badge>
          </div>
        </header>

        <div className="space-y-12">
          <section>
            <SectionHeading number="01 /" title="Botões" note="Button · variant · size · disabled" />
            <Card description="O mesmo componente assume diferentes aparências usando props.">
              <div className="flex flex-wrap items-center gap-3">
                <Button>Primary action ↗</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-zinc-800 pt-5">
                <Button size="sm">Small</Button><Button size="md" variant="secondary">Medium</Button><Button size="lg" variant="outline">Large</Button>
              </div>
            </Card>
          </section>

          <section>
            <SectionHeading number="02 /" title="Badges" note="Badge · variant · dot" />
            <Card description="Etiquetas compactas para comunicar status e categorias.">
              <div className="flex flex-wrap gap-3">
                <Badge variant="success" dot>Concluído</Badge>
                <Badge variant="error" dot>Falhou</Badge>
                <Badge variant="warning" dot>Pendente</Badge>
                <Badge variant="info">Informação</Badge>
                <Badge variant="neutral">Rascunho</Badge>
              </div>
            </Card>
          </section>

          <section>
            <SectionHeading number="03 /" title="Campos de entrada" note="Input · label · helperText · error" />
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <div className="space-y-4">
                  <Input label="Nome completo" placeholder="Ex.: Ana Souza" value={name} onChange={(e) => { setName(e.target.value); setSubmitted(false) }} helperText="Como devemos chamar você?" />
                  <Input label="E-mail" type="email" placeholder="voce@exemplo.com" value={email} onChange={(e) => { setEmail(e.target.value); setSubmitted(false) }} />
                </div>
              </Card>
              <Card title="Estado de validação" description="A prop error altera a borda e a mensagem de apoio.">
                <Input label="Código de acesso" placeholder="Digite seu código" value="123" onChange={() => {}} error="Este código é apenas um exemplo." />
                <div className="mt-4"><Input label="Campo desabilitado" placeholder="Indisponível" disabled /></div>
              </Card>
            </div>
          </section>

          <section>
            <SectionHeading number="04 /" title="Alertas" note="Alert · success · error · warning" />
            <Card description="A prop variant controla as cores, o ícone e o título do alerta.">
              <div className="mb-4 flex flex-wrap gap-2">
                <Button size="sm" variant={activeAlert === 'success' ? 'primary' : 'outline'} onClick={() => setActiveAlert('success')}>Success</Button>
                <Button size="sm" variant={activeAlert === 'error' ? 'danger' : 'outline'} onClick={() => setActiveAlert('error')}>Error</Button>
                <Button size="sm" variant={activeAlert === 'warning' ? 'secondary' : 'outline'} onClick={() => setActiveAlert('warning')}>Warning</Button>
              </div>
              <Alert variant={activeAlert}>Este é um exemplo de mensagem contextual exibida ao usuário.</Alert>
            </Card>
          </section>

          <section>
            <SectionHeading number="05 /" title="Card + composição" note="Componentes trabalhando juntos" />
            <div className="grid gap-4 md:grid-cols-3">
              <Card title="Starter" description="Para projetos pessoais." footer={<Button variant="outline" className="w-full">Selecionar</Button>}>
                <p className="text-3xl font-bold text-white">R$ 0<span className="text-sm font-normal text-zinc-500"> / mês</span></p>
                <div className="mt-4"><Badge variant="success">Gratuito</Badge></div>
              </Card>
              <Card title="Pro" description="Para quem quer ir além." className="border-studio-lime/40 shadow-glow" footer={<Button className="w-full">Começar agora ↗</Button>}>
                <p className="text-3xl font-bold text-white">R$ 29<span className="text-sm font-normal text-zinc-500"> / mês</span></p>
                <div className="mt-4"><Badge variant="info">Mais popular</Badge></div>
              </Card>
              <Card title="Enterprise" description="Soluções para equipes." footer={<Button variant="secondary" className="w-full">Falar com vendas</Button>}>
                <p className="text-3xl font-bold text-white">Custom</p>
                <div className="mt-4"><Badge variant="warning">Sob consulta</Badge></div>
              </Card>
            </div>
          </section>

          <section>
            <SectionHeading number="06 /" title="Exemplo de formulário" note="Estado controlado com useState" />
            <Card title="Entre para a lista" description="Exemplo simples de composição de Input, Button e Alert.">
              <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <Input label="Seu nome" placeholder="Nome" value={name} onChange={(e) => { setName(e.target.value); setSubmitted(false) }} />
                <Input label="Seu e-mail" type="email" placeholder="email@exemplo.com" value={email} onChange={(e) => { setEmail(e.target.value); setSubmitted(false) }} />
                <Button type="submit" className="h-[46px]">Enviar ↗</Button>
              </form>
              {submitted && <div className="mt-4"><Alert variant="success" title={`Obrigado, ${name}!`}>Seus dados foram recebidos nesta demonstração.</Alert></div>}
            </Card>
          </section>
        </div>

        <footer className="mt-16 flex flex-col justify-between gap-3 border-t border-zinc-800 pt-6 text-xs text-zinc-600 sm:flex-row">
          <span>UI STUDIO — Biblioteca de componentes React</span>
          <span className="font-mono">FEITO COM REACT + TAILWIND CSS</span>
        </footer>
      </div>
    </main>
  )
}