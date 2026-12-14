const screenImage = document.querySelector('#screen')
const buttons = document.querySelectorAll('button[data-image]')
const previews = new Map()
const scan = document.querySelector('.scan')
document.addEventListener('click', event => {
  if (!scan.contains(event.target)) scan.open = false
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && scan.open) {
    scan.open = false
    scan.querySelector('summary').focus()
  }
})
for (const button of buttons) {
  const image = new Image()
  image.src = 'assets/' + button.dataset.image + '.jpg'
  previews.set(button, image)
  button.addEventListener('click', () => {
    const preview = previews.get(button)
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
    screenImage.src = preview.src
    screenImage.alt = button.dataset.alt
    if (screenImage.getBoundingClientRect().top < -30) {
      screenImage.parentElement.scrollIntoView({block: 'start', behavior:
        matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
    }
  })
}
