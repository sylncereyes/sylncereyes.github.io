const radar = document.querySelector('.radar')
const motion = matchMedia('(prefers-reduced-motion: no-preference)')

document.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse' || !radar.offsetWidth) return
  const x = event.clientX / innerWidth - 0.5
  const y = event.clientY / innerHeight - 0.5
  radar.style.setProperty('--tilt', `rotateX(${-y * 22}deg) rotateY(${x * 22}deg)`)
})

window.addEventListener('hashchange', () => {
  const section = document.getElementById(location.hash.slice(1)) || document.getElementById('beranda')
  section.focus({ preventScroll: true })
})
