const btn = document.getElementById("btnTema");
let oscuro = false;

btn.addEventListener("click", () => {
    oscuro = !oscuro;

    document.documentElement.style.setProperty("--fondo", oscuro ? "#020617" : "#ffffff");
    document.documentElement.style.setProperty("--texto", oscuro ? "#e5e7eb" : "#0f172a");
    document.documentElement.style.setProperty("--card", oscuro ? "#1e293b" : "#f1f5f9");

    btn.textContent = oscuro ? "🌞" : "🌓";
});
