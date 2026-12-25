// Opens and closes the phone menu.
const button = document.querySelector('.menu-button')
const menu = document.getElementById('mobile_menu')
if (button && menu) {
  const set = (open) => {
    button.setAttribute('aria-expanded', String(open))
    menu.classList.toggle('open', open)
  }
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') set(false)
  })
  menu.addEventListener('click', () => set(false))
}
