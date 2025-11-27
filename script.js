// Seleção dos elementos
const form = document.getElementById("formContato");
const resultado = document.getElementById("resultado");

// Função de validar e-mail
function emailValido(email) {
    return /\S+@\S+\.\S+/.test(email);
}

// Evento de envio do formulário
form.addEventListener("submit", function(evento) {
    evento.preventDefault(); // Impede o envio real

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        resultado.textContent = "Preencha todos os campos!";
        resultado.style.color = "red";
        return;
    }

    if (!emailValido(email)) {
        resultado.textContent = "E-mail inválido!";
        resultado.style.color = "red";
        return;
    }

    resultado.textContent = "Mensagem enviada com sucesso!";
    resultado.style.color = "green";

    form.reset();
});
