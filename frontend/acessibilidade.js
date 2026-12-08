(() => {
  const chavePreferencia = 'casamoura:alto-contraste';
  const raiz = document.documentElement;
  let ativo = localStorage.getItem(chavePreferencia) === 'true';

  function atualizarBotoes() {
    document.querySelectorAll('[data-alto-contraste]').forEach((botao) => {
      botao.setAttribute('aria-pressed', String(ativo));
      botao.querySelector('[data-rotulo-contraste]').textContent =
        `Alto Contraste: ${ativo ? 'ON' : 'OFF'}`;
    });
  }

  raiz.classList.toggle('high-contrast-mode', ativo);

  document.addEventListener('DOMContentLoaded', () => {
    atualizarBotoes();
    document.querySelectorAll('[data-alto-contraste]').forEach((botao) => {
      botao.addEventListener('click', () => {
        ativo = !ativo;
        localStorage.setItem(chavePreferencia, String(ativo));
        raiz.classList.toggle('high-contrast-mode', ativo);
        atualizarBotoes();
      });
    });
  });
})();
