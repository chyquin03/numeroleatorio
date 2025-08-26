const numeroSecreto = Math.floor(Math.random() * 20) + 1;

    const inputPalpite = document.getElementById('palpite');
    const btnAdivinhar = document.getElementById('btnAdivinhar');
    const dicaDiv = document.getElementById('dica');

    function processarPalpite() {
      const palpite = Number(inputPalpite.value);

      if (!Number.isFinite(palpite) || palpite < 1 || palpite > 20) {
        dicaDiv.textContent = 'Por favor, insira um número válido entre 1 e 20.';
        return;
      }

      if (palpite === numeroSecreto) {
        dicaDiv.textContent = 'Parabéns! Você acertou o número secreto: ' + numeroSecreto + '.';
        btnAdivinhar.disabled = true;
        inputPalpite.disabled = true;
      } else if (palpite > numeroSecreto) {
        dicaDiv.textContent = 'Dica: é menor que ' + palpite + '. Tente novamente!';
      } else {
        dicaDiv.textContent = 'Dica: é maior que ' + palpite + '. Tente novamente!';
      }

      inputPalpite.value = '';
      inputPalpite.focus();
    }

    btnAdivinhar.addEventListener('click', processarPalpite);

    inputPalpite.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        processarPalpite();
      }
    });