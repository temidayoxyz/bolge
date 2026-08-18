import './style.css'

/* ── Bølge — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The school', href: 'index.html' },
  { key: 'lessons', label: 'Lessons', href: 'lessons.html' },
  { key: 'spots', label: 'Spots', href: 'spots.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/bolge/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/bolge/index.html" aria-label="Bølge — home">
        <span class="brand-mark">B</span>
        <span class="brand-name">Bølge<sup>Klitmøller</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-signal" href="/bolge/lessons.html">Book a lesson</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/bolge/index.html" aria-label="Bølge — home">
            <span class="brand-mark">B</span>
            <span class="brand-name">Bølge<sup>Klitmøller</sup></span>
          </a>
          <p class="footer-tag">Surf school on the North Sea — wetsuits all year, waves that are real, and the friendliest cold water in Europe.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The school</h4>
            <ul>
              <li><a href="/bolge/index.html">Home</a></li>
              <li><a href="/bolge/lessons.html">Lessons</a></li>
              <li><a href="/bolge/spots.html">The spots</a></li>
              <li><a href="/bolge/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/bolge/contact.html">Vesterhavsgade 8, Klitmøller</a></li>
              <li><a href="mailto:hej@bolgesurf.dk">hej@bolgesurf.dk</a></li>
              <li><a href="tel:+4597912210">+45 97 91 22 10</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Today</h4>
            <ul>
              <li><span style="color:var(--ink-soft)">1.2 m waves · 14 kn cross-shore</span></li>
              <li><span style="color:var(--ink-soft)">16° water · bring everything you own</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Bølge surfskole. Cold water, warm welcome.</span>
        <span class="swell">Swell is coming — check the board</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the crew reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Tak, ${name}. Your message is on the board — expect an answer within a day.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
