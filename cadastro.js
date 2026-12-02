
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    alert("Login enviado com sucesso!");

    // Aqui você poderá integrar o sistema
    // com um banco de dados ou uma API.
});

function loginSocial(rede) {
    alert("Login com " + rede +
        " precisa ser configurado.");
}

document.getElementById("cadastroLink")
    .addEventListener("click", function(event) {
        event.preventDefault();

        alert("Aqui será aberta a tela de cadastro.");
    });

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    alert("Login enviado com sucesso!");

    // Aqui você poderá integrar o sistema
    // com um banco de dados ou uma API.
});

function loginSocial(rede) {
    alert("Login com " + rede +
        " precisa ser configurado.");
}

document.getElementById("cadastroLink")
    .addEventListener("click", function(event) {
        event.preventDefault();

        alert("Aqui será aberta a tela de cadastro.");
    });