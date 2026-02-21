const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const messageDiv = document.getElementById("message");
const authContainer = document.getElementById("authCard");
const welcomeContainer = document.getElementById("welcomeContainer");
const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");

const showLoginLink = document.getElementById("showLogin");
const showRegisterLink = document.getElementById("showRegister");
const cardTitle = document.getElementById("cardTitle");

// Alternar Login/Cadastro
showLoginLink.addEventListener("click", e => {
    e.preventDefault();
    loginForm.classList.add("active");
    registerForm.classList.remove("active");
    cardTitle.innerText = "Login";
    messageDiv.innerText = "";
});

showRegisterLink.addEventListener("click", e => {
    e.preventDefault();
    registerForm.classList.add("active");
    loginForm.classList.remove("active");
    cardTitle.innerText = "Cadastro";
    messageDiv.innerText = "";
});

// Função para mensagens
function showMessage(msg, success = true) {
    messageDiv.innerText = msg;
    messageDiv.style.color = success ? "green" : "red";
    setTimeout(() => messageDiv.innerText = "", 4000);
}

// Cadastro via fetch
registerForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    try {
        const response = await fetch("/users/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            showMessage("✅ Cadastro realizado com sucesso!");
            registerForm.reset();
        } else {
            const error = await response.text();
            showMessage("❌ Erro no cadastro: " + error, false);
        }
    } catch (err) {
        showMessage("❌ Erro na conexão: " + err.message, false);
    }
});

// Login via fetch
loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch("/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            authContainer.style.display = "none";
            welcomeContainer.style.display = "block";
            welcomeUser.innerText = `Usuário: ${email}`;
        } else {
            const error = await response.text();
            showMessage("❌ Erro no login: " + error, false);
        }
    } catch (err) {
        showMessage("❌ Erro na conexão: " + err.message, false);
    }
});

// Logout
logoutBtn.addEventListener("click", () => {
    welcomeContainer.style.display = "none";
    authContainer.style.display = "block";
    messageDiv.innerText = "";
});