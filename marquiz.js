(() => {
  const trigger = document.querySelector('a[href^="#popup:marquiz_"]')
  if (!trigger) return
  const id = trigger.hash.slice('#popup:marquiz_'.length)
  const script = document.createElement('script')
  script.src = 'https://script.marquiz.ru/v2.js'
  script.async = true
  script.onload = () => {
    window.Marquiz.init({
      host: 'https://quiz.marquiz.ru',
      region: 'ru',
      id,
      autoOpen: false,
      autoOpenFreq: 'once',
      openOnExit: false,
      disableOnMobile: false,
    })
  }
  script.onerror = () => { trigger.href = 'https://mrqz.me/' + id }
  document.head.appendChild(script)
})()
