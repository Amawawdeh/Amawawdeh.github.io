(() => {
  const root = document.documentElement
  const color = document.querySelector('meta[name="theme-color"]')
  const key = 'awawdeh-theme'

  function apply(theme) {
    root.dataset.theme = theme
    color.content = theme === 'dark' ? '#080f24' : '#ffffff'
  }

  // Apply a saved preference before first paint. Storage is optional.
  try {
    if (localStorage.getItem(key) === 'dark') apply('dark')
  } catch {}

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme')
    function update() {
      const dark = root.dataset.theme === 'dark'
      toggle.setAttribute('aria-pressed', String(dark))
      toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode'
    }
    update()
    toggle.hidden = false
    toggle.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark')
      update()
      try {
        localStorage.setItem(key, root.dataset.theme)
      } catch {}
    })
  })
})()
