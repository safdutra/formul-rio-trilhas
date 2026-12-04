/* =====================================================
   Tema claro / escuro
   - Usa a escolha salva (localStorage) ou, se não houver,
     a preferência do sistema operacional.
   - Este arquivo é carregado no <head> para aplicar o tema
     ANTES da página aparecer (evita o "flash" de cor errada).
   ===================================================== */

(function () {
  var CHAVE = "tema-trilhas";
  var raiz = document.documentElement;
  var consultaEscuro = window.matchMedia("(prefers-color-scheme: dark)");

  function lerTemaSalvo() {
    try {
      return localStorage.getItem(CHAVE);
    } catch (e) {
      return null; // localStorage bloqueado: segue sem salvar
    }
  }

  function salvarTema(tema) {
    try {
      localStorage.setItem(CHAVE, tema);
    } catch (e) {}
  }

  function temaAtual() {
    return raiz.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function aplicarTema(tema) {
    raiz.setAttribute("data-theme", tema);

    // cor da barra do navegador no celular
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", tema === "dark" ? "#0e1018" : "#ffffff");

    // texto acessível do botão
    var botao = document.getElementById("botao-tema");
    if (botao) {
      var texto = tema === "dark" ? "Ativar modo claro" : "Ativar modo escuro";
      botao.setAttribute("aria-label", texto);
      botao.setAttribute("title", texto);
    }
  }

  // 1) aplica o tema imediatamente
  var salvo = lerTemaSalvo();
  aplicarTema(salvo === "dark" || salvo === "light" ? salvo : consultaEscuro.matches ? "dark" : "light");

  // 2) liga o botão quando a página carregar
  document.addEventListener("DOMContentLoaded", function () {
    aplicarTema(temaAtual()); // atualiza o rótulo do botão

    var botao = document.getElementById("botao-tema");
    if (!botao) return;

    botao.addEventListener("click", function () {
      var novo = temaAtual() === "dark" ? "light" : "dark";
      aplicarTema(novo);
      salvarTema(novo);
    });
  });

  // 3) se a pessoa nunca escolheu, acompanha o sistema
  consultaEscuro.addEventListener("change", function (e) {
    if (!lerTemaSalvo()) aplicarTema(e.matches ? "dark" : "light");
  });
})();
