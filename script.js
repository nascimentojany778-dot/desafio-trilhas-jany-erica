
const formulario = document.getElementById("formulario");

const telefone = document.getElementById("telefone");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const nascimento = document.getElementById("nascimento");

// MOSTRAR MENSAGEM DE ERRO
function mostrarErro(campo, mensagem) {
    const grupo = campo.parentElement;
    const erro = grupo.querySelector(".erro");

    erro.textContent = mensagem;
    campo.classList.add("invalido");
}

// LIMPAR MENSAGEM DE ERRO
function limparErro(campo) {
    const grupo = campo.parentElement;
    const erro = grupo.querySelector(".erro");

    erro.textContent = "";
    campo.classList.remove("invalido");
}

// VALIDAR TELEFONE
function validarTelefone() {
    const numero = telefone.value.replace(/\D/g, "");

    if (!/^\d{10,11}$/.test(numero)) {
        mostrarErro(telefone, "Digite um telefone válido com DDD.");
        return false;
    }

    limparErro(telefone);
    return true;
}

// VALIDAR E-MAIL
function validarEmail() {
    const valor = email.value.trim();

    const regra = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regra.test(valor)) {
        mostrarErro(email, "Digite um endereço de e-mail válido.");
        return false;
    }

    limparErro(email);
    return true;
}

// VALIDAR CPF
function validarCPF() {
    const numero = cpf.value.replace(/\D/g, "");

    if (!/^\d{11}$/.test(numero) || /^(\d)\1{10}$/.test(numero)) {
        mostrarErro(cpf, "Digite um CPF válido.");
        return false;
    }

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;
    let digito1 = resto === 10 ? 0 : resto;

    if (digito1 !== Number(numero[9])) {
        mostrarErro(cpf, "Digite um CPF válido.");
        return false;
    }

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;
    let digito2 = resto === 10 ? 0 : resto;

    if (digito2 !== Number(numero[10])) {
        mostrarErro(cpf, "Digite um CPF válido.");
        return false;
    }

    limparErro(cpf);
    return true;
}

// VALIDAR DATA DE NASCIMENTO
function validarNascimento() {
    const valor = nascimento.value;

    if (!valor) {
        mostrarErro(nascimento, "Informe sua data de nascimento.");
        return false;
    }

    const [ano, mes, dia] = valor.split("-").map(Number);

    const data = new Date(ano, mes - 1, dia);

    const dataExiste =
        data.getFullYear() === ano &&
        data.getMonth() === mes - 1 &&
        data.getDate() === dia;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (!dataExiste || data > hoje) {
        mostrarErro(nascimento, "Informe uma data válida, que não seja futura.");
        return false;
    }

    limparErro(nascimento);
    return true;
}

// VERIFICAR FORMULÁRIO
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const telefoneValido = validarTelefone();
    const emailValido = validarEmail();
    const cpfValido = validarCPF();
    const nascimentoValido = validarNascimento();

    if (
        telefoneValido &&
        emailValido &&
        cpfValido &&
        nascimentoValido
    ) {
        alert("Inscrição realizada com sucesso!");
    }
});

// VERIFICAR CAMPOS DURANTE A CORREÇÃO
telefone.addEventListener("input", validarTelefone);
email.addEventListener("input", validarEmail);
cpf.addEventListener("input", validarCPF);
nascimento.addEventListener("change", validarNascimento);

// LIMPAR ERROS AO CANCELAR
formulario.addEventListener("reset", function() {
    setTimeout(function() {
        [telefone, email, cpf, nascimento].forEach(limparErro);
    }, 0);
});
