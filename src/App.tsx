import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from './data/menu'
import { TESTIMONIALS } from './data/testimonials'

type Theme = 'light' | 'dark'

type CartItem = MenuItem & {
  quantity: number
}

type OrderFormState = {
  name: string
  notes: string
  address: string
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Fazer pedido', href: '#pedido' },
  { label: 'Contato', href: '#contato' },
]

const HERO_METRICS = [
  { label: 'Pedidos enviados', value: '+12k' },
  { label: 'Avaliação média', value: '4.9/5' },
  { label: 'Anos de história', value: '12' },
]

const MISSION_VALUES = [
  {
    title: 'Missão',
    description:
      'Servir hambúrgueres autorais com ingredientes frescos, valorizando o produtor local e o tempo de preparo artesanal.',
  },
  {
    title: 'Visão',
    description:
      'Ser a hamburgueria preferida da cidade, referência em experiência gastronômica acessível e atendimento humanizado.',
  },
  {
    title: 'Valores',
    description:
      'Transparência, sustentabilidade, respeito à equipe e inovação constante no cardápio.',
  },
]

const CONTACT_INFO = {
  phone: '(83) 99999-9999',
  whatsapp: '5583999999999',
  address: 'Av.Epitácio Pessoa, JP/PB',
  hours: 'Ter a Dom • 18h às 23h',
  instagram: 'https://instagram.com/burgerartesanal',
  ifood: 'https://www.ifood.com.br/',
}

const CURRENCY = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const THEME_STORAGE_KEY = 'hamburgueria-theme'

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null
    return stored ?? 'light'
  })

  const [selectedCategory, setSelectedCategory] = useState<string>('Todos')
  const [cart, setCart] = useState<CartItem[]>([])
  const [form, setForm] = useState<OrderFormState>({
    name: '',
    notes: '',
    address: '',
  })

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme)
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    }
  }, [theme])

  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'Todos') return MENU_ITEMS
    return MENU_ITEMS.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  )

  const formatWhatsappMessage = () => {
    const intro = `🍔 Novo pedido - ${form.name}`
    const items = cart
      .map(
        (item) =>
          `• ${item.quantity}x ${item.name} (${CURRENCY.format(item.price)})`,
      )
      .join('\n')
    const notes = form.notes ? `Observações: ${form.notes}` : 'Observações: -'
    const address = form.address ? `Entregar em: ${form.address}` : ''
    const total = `Total: ${CURRENCY.format(cartTotal)}`
    return [intro, '', items, '', notes, address, total]
      .filter(Boolean)
      .join('\n')
  }

  const handleAddToCart = (menuItem: MenuItem) => {
    setCart((previous) => {
      const exists = previous.find((item) => item.id === menuItem.id)
      if (exists) {
        return previous.map((item) =>
          item.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...previous, { ...menuItem, quantity: 1 }]
    })
  }

  const handleQuantityChange = (id: string, delta: number) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const handleRemoveItem = (id: string) => {
    setCart((previous) => previous.filter((item) => item.id !== id))
  }

  const handleFormChange = (field: keyof OrderFormState, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }))
  }

  const handleSubmitOrder = (event: FormEvent) => {
    event.preventDefault()
    if (!form.name.trim()) {
      alert('Por favor, informe seu nome antes de enviar o pedido.')
      return
    }
    if (cart.length === 0) {
      alert('Adicione pelo menos um item ao carrinho.')
      return
    }

    const message = encodeURIComponent(formatWhatsappMessage())
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${message}`, '_blank')
  }

  const toggleTheme = () =>
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))

  return (
    <>
      <nav className="top-nav">
        <div className="brand">
          <span className="brand-mark">Burguer Station</span>
          <p>hamburgueria artesanal</p>
        </div>
        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="ghost" onClick={toggleTheme} aria-label="Alternar tema">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <a className="primary" href="#pedido">
            Peça agora
          </a>
        </div>
      </nav>

      <header className="hero" id="inicio">
        <div className="hero-content">
          <p className="highlight">Novo cardápio de verão disponível</p>
          <h1>
            Burgers autorais,
            <br /> ingredientes de verdade.
          </h1>
          <p>
            Experimente uma experiência completa em uma landing page interativa.
            Escolha seus favoritos, personalize o pedido e envie direto para o nosso time.
          </p>
          <div className="hero-cta">
            <a className="primary" href="#cardapio">
              Ver cardápio
            </a>
            <button className="ghost" onClick={() => document.querySelector('#pedido')?.scrollIntoView({ behavior: 'smooth' })}>
              Montar pedido
            </button>
          </div>
          <div className="metrics">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80"
            alt="Clássico da Casa"
          />
          <div className="hero-card">
            <p>Blend Fit 180g + brioche tostado</p>
            <span>Pronto em 18 min</span>
          </div>
        </div>
      </header>

      <main>
        <section id="cardapio" className="section">
          <div className="section-header">
            <p className="highlight">Cardápio</p>
            <h2>Selecione sua próxima combinação</h2>
            <p>Filtros rápidos para encontrar o burger perfeito para cada momento.</p>
          </div>

          <div className="filters">
            {['Todos', ...MENU_CATEGORIES].map((category) => (
              <button
                key={category}
                className={category === selectedCategory ? 'filter active' : 'filter'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="cards-grid">
            {filteredMenu.map((item) => (
              <article key={item.id} className="card menu-card">
                <img src={item.image} alt={item.name} loading="lazy" />
                <div>
                  <div className="card-header">
                    <h3>{item.name}</h3>
                    <span>{CURRENCY.format(item.price)}</span>
                  </div>
                  <p>{item.description}</p>
                  <ul className="tags">
                    {item.highlights.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <button className="primary" onClick={() => handleAddToCart(item)}>
                  Adicionar ao pedido
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="sobre" className="section about">
          <div className="section-header">
            <p className="highlight">Sobre nós</p>
            <h2>Tradição artesanal e hospitalidade digital</h2>
            <p>
              Começamos em uma garagem em 2013 com um único objetivo: fazer burgers suculentos e memoráveis.
              Hoje, combinamos atendimento humano com tecnologia para facilitar o seu pedido.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <h3>Nossa história</h3>
              <p>
                Crescemos com processos transparentes, ingredientes selecionados em feiras locais e uma equipe apaixonada.
                A cozinha aberta permite que cada cliente acompanhe o preparo e sinta o aroma da parrilla.
              </p>
              <div className="mission-list">
                {MISSION_VALUES.map((value) => (
                  <article key={value.title}>
                    <h4>{value.title}</h4>
                    <p>{value.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="about-gallery">
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
                alt="Hambúrguer com queijo derretido"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=600&q=80"
                alt="Hambúrguer artesanal suculento"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="pedido" className="section order">
          <div className="section-header">
            <p className="highlight">Fazer pedido</p>
            <h2>Monte, revise e envie direto no WhatsApp</h2>
            <p>
              Adicione itens do cardápio, personalize com observações e finalize pelo WhatsApp com apenas um toque.
            </p>
          </div>

          <div className="order-grid">
            <form className="card form" onSubmit={handleSubmitOrder}>
              <label>
                Nome completo
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => handleFormChange('name', event.target.value)}
                  placeholder="Como devemos te chamar?"
                  required
                />
              </label>

              <label>
                Observações
                <textarea
                  value={form.notes}
                  onChange={(event) => handleFormChange('notes', event.target.value)}
                  placeholder="Retirar cebola, ponto da carne, alergias..."
                  rows={3}
                />
              </label>

              <label>
                Endereço para entrega (opcional)
                <input
                  type="text"
                  value={form.address}
                  onChange={(event) => handleFormChange('address', event.target.value)}
                  placeholder="Rua, número, complemento"
                />
              </label>

              <div className="form-footer">
                <div>
                  <span>Total estimado</span>
                  <strong>{CURRENCY.format(cartTotal)}</strong>
                </div>
                <button type="submit" className="primary" disabled={cart.length === 0}>
                  Enviar pelo WhatsApp
                </button>
              </div>
            </form>

            <div className="card cart">
              <div className="cart-header">
                <h3>Itens selecionados</h3>
                <span>{cart.length} itens</span>
              </div>

              {cart.length === 0 ? (
                <p className="muted">Seu carrinho está vazio. Adicione burgers para continuar.</p>
              ) : (
                <ul>
                  {cart.map((item) => (
                    <li key={item.id}>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{CURRENCY.format(item.price)}</small>
                      </div>
                      <div className="cart-actions">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(item.id, -1)}
                          aria-label={`Remover unidade de ${item.name}`}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(item.id, 1)}
                          aria-label={`Adicionar unidade de ${item.name}`}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="ghost"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          remover
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {cart.length > 0 && (
                <div className="cart-total">
                  <span>Total</span>
                  <strong>{CURRENCY.format(cartTotal)}</strong>
                </div>
              )}

              <div className="message-preview">
                <span>Prévia do WhatsApp</span>
                <pre>{formatWhatsappMessage()}</pre>
              </div>
            </div>
          </div>
        </section>

        <section className="section testimonials" id="avaliacoes">
          <div className="section-header">
            <p className="highlight">Avaliações reais</p>
            <h2>Credibilidade construída prato a prato</h2>
            <p>Clientes e creators compartilham como a experiência entrega sabor e serviço impecáveis.</p>
          </div>

          <div className="cards-grid">
            {TESTIMONIALS.map((testimonial) => (
              <article key={testimonial.id} className="card testimonial-card">
                <div className="testimonial-person">
                  <img src={testimonial.avatar} alt={testimonial.name} loading="lazy" />
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
                <p>“{testimonial.comment}”</p>
                <RatingStars rating={testimonial.rating} />
              </article>
            ))}
          </div>
        </section>

        <section id="contato" className="section contact">
          <div className="section-header">
            <p className="highlight">Contato</p>
            <h2>Fale com a gente</h2>
            <p>Estamos online para tirar dúvidas, receber pedidos corporativos e atender eventos.</p>
          </div>

          <div className="contact-grid">
            <div className="card">
              <h3>Loja física</h3>
              <p>{CONTACT_INFO.address}</p>
              <p>Horário: {CONTACT_INFO.hours}</p>
            </div>
            <div className="card">
              <h3>WhatsApp & telefone</h3>
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noreferrer">
                WhatsApp {CONTACT_INFO.phone}
              </a>
              <p>Prazo médio de resposta: 2 min.</p>
            </div>
            <div className="card">
              <h3>Redes sociais</h3>
              <div className="social-links">
                <a href={CONTACT_INFO.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
                <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a href={CONTACT_INFO.ifood} target="_blank" rel="noreferrer">
                  iFood
                </a>
              </div>
            </div>
          </div>
          <div className="contact-cta">
            <a
              className="primary"
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              Entrar em contato pelo WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Burguer Station • Hamburgueria artesanal</p>
        <p>Desenvolvido por Caio Souto.</p>
      </footer>
    </>
  )
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>{index < rating ? '★' : '☆'}</span>
      ))}
    </div>
  )
}

export default App
