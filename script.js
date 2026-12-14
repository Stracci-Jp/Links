function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")

  const img = document.querySelector("#profile img")

  if (html.classList.contains("light")) {
    img.setAttribute("src", "./assets/Captura de tela 2026-12-14 081025.png")
  } else {
    img.setAttribute("src", "./assets/Captura de tela 2026-12-14 081025.png")
  }
}
