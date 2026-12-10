const formSimulacao = document.getElementById("formSimulacao");
const nomeClienteInput = document.querySelector("#nomeCliente");
const planoSelect = document.getElementById("plano");
const adicionalSelect = document.querySelector("#adicional");
const btnLimpar = document.getElementById("btnLimpar");

const mensagemStatus = document.getElementById("mensagemStatus");
const resumoCliente = document.getElementById("resumoCliente");
const resumoPlano = document.getElementById("resumoPlano");
const resumoAdicional = document.getElementById("resumoAdicional");
const resumoTotal = document.getElementById("resumoTotal");

function limparResumo() {
  mensagemStatus.textContent = "";
  mensagemStatus.style.color = "";
  resumoCliente.textContent = "";
  resumoPlano.textContent = "";
  resumoAdicional.textContent = "";
  resumoTotal.textContent = "";
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

formSimulacao.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = nomeClienteInput.value.trim();
  const planoEscolhido = planoSelect.value;
  const adicionalEscolhido = adicionalSelect.value;

  if (nome === "" || planoEscolhido === "" || adicionalEscolhido === "") {
    resumoCliente.textContent = "";
    resumoPlano.textContent = "";
    resumoAdicional.textContent = "";
    resumoTotal.textContent = "";

    mensagemStatus.textContent =
      "Erro: preencha o nome, o plano de internet e o serviço adicional antes de simular.";
    mensagemStatus.style.color = "red";
    return;
  }

  let valorPlano = 0;
  if (planoEscolhido === "200 Mega") {
    valorPlano = 79.9;
  } else if (planoEscolhido === "400 Mega") {
    valorPlano = 99.9;
  } else if (planoEscolhido === "600 Mega") {
    valorPlano = 129.9;
  } else if (planoEscolhido === "1 Giga") {
    valorPlano = 159.9;
  }

  let valorAdicional = 0;
  if (adicionalEscolhido === "Nenhum") {
    valorAdicional = 0;
  } else if (adicionalEscolhido === "Streaming") {
    valorAdicional = 29.9;
  } else if (adicionalEscolhido === "Telefonia fixa") {
    valorAdicional = 19.9;
  } else if (adicionalEscolhido === "Streaming + Telefonia") {
    valorAdicional = 39.9;
  }

  const totalMensal = valorPlano + valorAdicional;

  mensagemStatus.textContent = "Simulação realizada com sucesso!";
  mensagemStatus.style.color = "green";

  resumoCliente.textContent = `Cliente: ${nome}`;
  resumoPlano.textContent = `Plano: ${planoEscolhido} (${formatarMoeda(valorPlano)}/mês)`;
  resumoAdicional.textContent = `Serviço adicional: ${adicionalEscolhido} (${formatarMoeda(valorAdicional)}/mês)`;
  resumoTotal.textContent = `Valor mensal total: ${formatarMoeda(totalMensal)}`;
});

btnLimpar.addEventListener("click", function () {
  formSimulacao.reset();
  limparResumo();
});