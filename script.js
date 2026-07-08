const email = document.getElementById("email");
const senha = document.getElementById("senha");

const msgEmail = document.getElementById("msgEmail");
const form = document.getElementById("formCadastro");
const resultado = document.getElementById("resultado");

email.addEventListener("input", () => {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(regexEmail.test(email.value)){
        msgEmail.textContent = "✔ E-mail válido";
        msgEmail.className = "valido";
    }
    else{
        msgEmail.textContent = "✖ E-mail inválido";
        msgEmail.className = "invalido";
    }
});

form.addEventListener("submit", function(event){
    event.preventDefault();

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);

    const senhaValida =
        senha.value.length >= 8 &&
        /[A-Z]/.test(senha.value) &&
        /[a-z]/.test(senha.value) &&
        /[0-9]/.test(senha.value) &&
        /[!@#$%^&*(),.?":{}|<>]/.test(senha.value);

    if(emailValido && senhaValida){
        resultado.textContent = "Cadastro realizado com sucesso!";
        resultado.className = "valido";
    }
    else{
        resultado.textContent =
        "A senha deve conter no mínimo 8 caracteres, uma letra maiúscula, uma minúscula, um número e um caractere especial.";
        resultado.className = "invalido";
    }
});