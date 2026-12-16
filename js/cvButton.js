// cvButton.js — botão de CV: abre o cv.html num separador novo
export function initCvButton() {
  const botao = document.getElementById('hero-cv');
  if (!botao) {
    console.warn('cvButton: #hero-cv não encontrado.');
    return;
  }

  botao.addEventListener('click', function (e) {
    e.preventDefault();

    const janela = window.open('cv.html', '_blank');
    if (!janela) {
      // Popup bloqueado — plano B: abrir na mesma janela
      window.location.href = 'cv.html';
    }
  });
}