/* =====================================================
   Validação do formulário de inscrição - Programa Trilhas
   Cada função recebe o valor digitado e devolve:
     - "" (string vazia) se estiver tudo certo
     - uma mensagem de erro se algo estiver errado
   ===================================================== */

/* ---------- Helpers (compartilhados) ---------- */

// mostra (ou limpa) a mensagem de erro logo abaixo do campo
function mostrarErro(input, mensagem) {
  const span = document.getElementById("erro-" + input.id);
  if (!span) return;
  span.textContent = mensagem;
  input.classList.toggle("invalido", mensagem !== "");
}

function somenteDigitos(texto) {
  return texto.replace(/\D/g, "");
}

/* =====================================================
   Telefone e E-mail
   ===================================================== */

function validarTelefone(valor) {
  if (valor.trim() === "") return "Insira um número de telefone válido";
  if (/[a-zA-Z]/.test(valor)) return "O telefone não pode conter letras";

  const digitos = somenteDigitos(valor);
  if (digitos.length !== 10 && digitos.length !== 11) {
    return "Insira um número de telefone válido, com DDD (10 ou 11 números)";
  }
  return "";
}

function validarEmail(valor) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(valor.trim())) return "Insira um e-mail válido";
  return "";
}

/* =====================================================
   CPF e Data de nascimento
   ===================================================== */

function validarCPF(valor) {
  const cpf = somenteDigitos(valor);

  if (cpf.length !== 11) return "O CPF deve ter 11 números";
  // rejeita sequências como 111.111.111-11
  if (/^(\d)\1{10}$/.test(cpf)) return "Insira um CPF válido";

  // cálculo dos dígitos verificadores
  function calcularDigito(base) {
    let soma = 0;
    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * (base.length + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  }

  const digito1 = calcularDigito(cpf.slice(0, 9));
  const digito2 = calcularDigito(cpf.slice(0, 10));

  if (digito1 !== Number(cpf[9]) || digito2 !== Number(cpf[10])) {
    return "Insira um CPF válido";
  }
  return "";
}

function validarDataNascimento(valor) {
  const partes = valor.trim().split("/");
  if (partes.length !== 3) return "Insira a data no formato dd/mm/aaaa";

  const dia = Number(partes[0]);
  const mes = Number(partes[1]);
  const ano = Number(partes[2]);

  if (!dia || !mes || !ano || partes[2].length !== 4) {
    return "Insira a data no formato dd/mm/aaaa";
  }

  // cria a data e confere se ela "voltou" igual (31/02 vira março, por exemplo)
  const data = new Date(ano, mes - 1, dia);
  const existe =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!existe) return "Essa data não existe";

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  if (data > hoje) return "A data de nascimento não pode ser no futuro";

  return "";
}

/* =====================================================
   Máscaras (melhoram a digitação)
   ===================================================== */

function mascaraCPF(valor) {
  return somenteDigitos(valor)
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function mascaraData(valor) {
  return somenteDigitos(valor)
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d)/, "$1/$2");
}

/* =====================================================
   Ligação com a página
   ===================================================== */

const form = document.getElementById("formulario");
const campoTelefone = document.getElementById("telefone");
const campoEmail = document.getElementById("email");
const campoCPF = document.getElementById("cpf");
const campoNascimento = document.getElementById("nascimento");

// cada campo com sua função de validação
const validacoes = [
  { input: campoNascimento, validar: validarDataNascimento },
  { input: campoCPF, validar: validarCPF },
  { input: campoEmail, validar: validarEmail },
  { input: campoTelefone, validar: validarTelefone },
];

// valida um campo e mostra/limpa a mensagem; devolve true se estiver ok
function validarCampo({ input, validar }) {
  const mensagem = validar(input.value);
  mostrarErro(input, mensagem);
  return mensagem === "";
}

// máscaras
campoCPF.addEventListener("input", () => {
  campoCPF.value = mascaraCPF(campoCPF.value);
});
campoNascimento.addEventListener("input", () => {
  campoNascimento.value = mascaraData(campoNascimento.value);
});

// valida ao sair do campo e atualiza o erro enquanto a pessoa corrige
validacoes.forEach((item) => {
  item.input.addEventListener("blur", () => validarCampo(item));
  item.input.addEventListener("input", () => {
    if (item.input.classList.contains("invalido")) validarCampo(item);
  });
});

// valida tudo ao enviar
form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // roda TODAS as validações (sem parar na primeira que falhar)
  const resultados = validacoes.map(validarCampo);
  const tudoCerto = resultados.every(Boolean);

  if (tudoCerto) {
    alert("Inscrição realizada com sucesso!");
    form.reset();
  }
});

// "Cancelar" (type="reset") também limpa as mensagens de erro
form.addEventListener("reset", () => {
  validacoes.forEach(({ input }) => mostrarErro(input, ""));
});
