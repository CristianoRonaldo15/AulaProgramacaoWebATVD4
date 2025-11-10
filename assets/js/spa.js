// -------------------- VALIDAÇÃO DO FORMULÁRIO --------------------
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cadastroForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    clearErrors(form);

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const cpf = form.cpf.value.trim();

    if (nome.length < 3) {
      showError(form.nome, "O nome deve ter pelo menos 3 caracteres.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError(form.email, "Informe um e-mail válido.");
      valid = false;
    }
    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) {
      showError(form.cpf, "Informe um CPF no formato 000.000.000-00.");
      valid = false;
    }

    if (valid) {
      alert("Formulário enviado com sucesso! 🎉");
      form.reset();
    }
  });

  function showError(input, message) {
    input.classList.add("error");
    const msg = document.createElement("small");
    msg.className = "error-message";
    msg.textContent = message;
    input.parentNode.insertBefore(msg, input.nextSibling);
  }

  function clearErrors(form) {
    form.querySelectorAll(".error-message").forEach((el) => el.remove());
    form.querySelectorAll(".error").forEach((el) => el.classList.remove("error"));
  }
});

// -------------------- MODO ALTO CONTRASTE --------------------
const btnHC = document.getElementById('toggle-contrast');
if (btnHC) {
  btnHC.addEventListener('click', () => {
    document.documentElement.classList.toggle('high-contrast');
    const active = document.documentElement.classList.contains('high-contrast');
    btnHC.setAttribute('aria-pressed', active);
    localStorage.setItem('highContrast', active);
  });

  if (localStorage.getItem('highContrast') === 'true') {
    document.documentElement.classList.add('high-contrast');
  }
}

// -------------------- MODO ESCURO GLOBAL --------------------
document.addEventListener("DOMContentLoaded", () => {
  const toggleThemeBtn = document.getElementById("toggle-theme");
  const body = document.body;

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    if (toggleThemeBtn) toggleThemeBtn.textContent = "☀️";
  }

  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      const isDark = body.classList.contains("dark-mode");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      toggleThemeBtn.textContent = isDark ? "☀️" : "🌙";
    });
  }
});

// -------------------- ESC PARA FECHAR MODAL OU MENU --------------------
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // fechar modal ou menu mobile (futuro)
  }
});
