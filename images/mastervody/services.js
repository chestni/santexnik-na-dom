export function mountServices() {
  const filters = document.querySelectorAll('#tasks .mv-filters button')
  const cards = document.querySelectorAll('#tasks .mv-service-card')
  filters.forEach((button, index) => {
    button.addEventListener('click', () => {
      filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
      cards.forEach((card, position) => {
        card.hidden = index !== 0 && Math.floor(position / 6) !== index - 1
      })
    })
  })
}
