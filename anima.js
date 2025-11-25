const auto = document.getElementById("auto");

if (auto) {
  auto.addEventListener("click", function() {
    auto.classList.toggle("mover");

    if (auto.classList.contains("mover")) {
      auto.style.transform = "translateX(80vw)";
    } else {
      auto.style.transform = "translateX(0)";
    }
  });
}




