export function mountNavigation() {
  const controller = new AbortController()
  const { signal } = controller
  const desktop = document.querySelector('.desktop-nav')
  const details = desktop.querySelector('details')
  const mobile = document.querySelector('#menu nav')
  const film = document.querySelector('video')
  for (const item of desktop.querySelectorAll('a')) mobile.append(item.cloneNode(true))
  const labels = [...document.querySelectorAll('[data-en]')].map((node) => ({
    node,
    es: node.textContent,
    en: node.dataset.en,
  }))
  const languages = document.querySelectorAll('.languages button')
  const menu = document.getElementById('menu')
  const trigger = document.querySelector('.burger')
  function translate(lang) {
    for (const node of [menu, trigger])
      node.setAttribute('aria-label', lang === 'es' ? 'Menú' : 'Menu')
    document.documentElement.lang = lang
    for (const label of labels) label.node.textContent = label[lang]
    for (const button of languages)
      button.setAttribute('aria-pressed', String(button.lang === lang))
    for (const item of document.querySelectorAll('[data-page]'))
      item.href = `https://ritmofestival.com/${lang}/${item.dataset.page}`
    for (const item of document.querySelectorAll('.close'))
      item.setAttribute('aria-label', lang === 'es' ? 'Cerrar' : 'Close')
  }
  for (const button of languages)
    button.addEventListener('click', () => translate(button.lang), { signal })
  for (const opener of document.querySelectorAll('[data-open]')) {
    const dialog = document.getElementById(opener.dataset.open)
    opener.addEventListener(
      'click',
      () => {
        dialog.showModal()
        if (dialog.contains(film))
          film.play().catch(() => {
            film.controls = true
          })
      },
      { signal },
    )
    dialog.addEventListener(
      'click',
      (event) => {
        if (event.target === dialog || event.target.closest('a,.close,.languages button'))
          dialog.close()
      },
      { signal },
    )
  }
  document.querySelector('#film').addEventListener('close', () => film.pause(), { signal })
  document.addEventListener(
    'click',
    (event) => {
      if (!details.contains(event.target)) details.open = false
    },
    { signal },
  )
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && details.open) {
        details.open = false
        details.querySelector('summary').focus()
      }
    },
    { signal },
  )
  return () => {
    translate('es')
    controller.abort()
    film.pause()
    mobile.replaceChildren()
  }
}
