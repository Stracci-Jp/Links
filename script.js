function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")

  const img = document.querySelector("#profile img")

  if (html.classList.contains("light")) {
    img.setAttribute("src", "./assets/avatar-perfi-jão.jpg")
  } else {
    img.setAttribute("src", "./assets/Screenshot_20260612-192558.png")
  }
}
