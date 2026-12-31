/* Renda Real - Minimal vanilla JS for navigation and interactive calculators */
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav-links');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  function fmtBRL(value) {
    if (!isFinite(value)) return 'R$ 0,00';
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function num(id) {
    var el = document.getElementById(id);
    if (!el) return 0;
    var raw = String(el.value).replace(',', '.');
    var v = parseFloat(raw);
    return isFinite(v) && v >= 0 ? v : 0;
  }

  // Calculadora Motorista / Entregador de App
  var appCalcForm = document.getElementById('calc-app-form');
  if (appCalcForm) {
    function updateAppCalc() {
      var bruto = num('app-bruto');
      var km = num('app-km');
      var horas = num('app-horas');
      var consumo = num('app-consumo') || 10;
      var precoComb = num('app-combustivel');
      var manutKm = num('app-manutencao');
      var fixos = num('app-fixos');

      var custoComb = (km / consumo) * precoComb;
      var custoManut = km * manutKm;
      var custoTotal = custoComb + custoManut + fixos;
      var liquido = bruto - custoTotal;
      var rHora = horas > 0 ? liquido / horas : 0;
      var rKm = km > 0 ? liquido / km : 0;
      var margem = bruto > 0 ? (liquido / bruto) * 100 : 0;

      document.getElementById('out-liquido').textContent = fmtBRL(liquido);
      document.getElementById('out-rhora').textContent = fmtBRL(rHora) + '/h';
      document.getElementById('out-rkm').textContent = fmtBRL(rKm) + '/km';
      document.getElementById('out-custos').textContent = fmtBRL(custoTotal);
      document.getElementById('out-margem').textContent = margem.toFixed(1).replace('.', ',') + '%';
      document.getElementById('out-comb').textContent = fmtBRL(custoComb);
      document.getElementById('out-manut').textContent = fmtBRL(custoManut);

      var banner = document.getElementById('app-risk-banner');
      if (liquido <= 0) {
        banner.className = 'risk-banner risk-high';
        banner.textContent = 'Atenção: seus custos superaram o faturamento informado. Revise os gastos por km, consumo ou horários de pico.';
      } else if (margem < 40) {
        banner.className = 'risk-banner risk-warn';
        banner.textContent = 'Margem apertada (' + margem.toFixed(1).replace('.', ',') + '%). Separe ' + fmtBRL(custoManut + fixos) + ' para manutenção, impostos e reserva do veículo antes de gastar.';
      } else {
        banner.className = 'risk-banner risk-ok';
        banner.textContent = 'Boa margem operacional (' + margem.toFixed(1).replace('.', ',') + '%). Lembre-se de transferir ' + fmtBRL(custoManut) + ' para a conta de manutenção e troca do veículo.';
      }
    }
    appCalcForm.addEventListener('input', updateAppCalc);
    updateAppCalc();
  }

  // Calculadora de Consignado para Professores
  var consigForm = document.getElementById('calc-consig-form');
  if (consigForm) {
    function updateConsigCalc() {
      var salario = num('prof-salario');
      var parcelasAtuais = num('prof-atuais');
      var valorNovo = num('prof-valor');
      var taxaMensal = num('prof-taxa') / 100;
      var prazo = Math.max(1, Math.round(num('prof-prazo') || 1));
      var limitePct = 35;

      var novaParcela = 0;
      if (valorNovo > 0) {
        if (taxaMensal > 0) {
          var f = Math.pow(1 + taxaMensal, prazo);
          novaParcela = valorNovo * ((taxaMensal * f) / (f - 1));
        } else {
          novaParcela = valorNovo / prazo;
        }
      }

      var totalPago = novaParcela * prazo;
      var jurosTotais = Math.max(0, totalPago - valorNovo);
      var comprometimentoAtual = salario > 0 ? (parcelasAtuais / salario) * 100 : 0;
      var comprometimentoNovo = salario > 0 ? ((parcelasAtuais + novaParcela) / salario) * 100 : 0;
      var sobra = salario - parcelasAtuais - novaParcela;
      var margemDisp = Math.max(0, (salario * (limitePct / 100)) - parcelasAtuais);

      document.getElementById('consig-parcela').textContent = fmtBRL(novaParcela);
      document.getElementById('consig-total').textContent = fmtBRL(totalPago);
      document.getElementById('consig-juros').textContent = fmtBRL(jurosTotais);
      document.getElementById('consig-pct').textContent = comprometimentoNovo.toFixed(1).replace('.', ',') + '%';
      document.getElementById('consig-sobra').textContent = fmtBRL(sobra);
      document.getElementById('consig-margem').textContent = fmtBRL(margemDisp);

      var banner = document.getElementById('consig-risk-banner');
      if (salario <= 0) {
        banner.className = 'risk-banner risk-warn';
        banner.textContent = 'Informe seu salário líquido mensal para calcular o comprometimento.';
      } else if (comprometimentoNovo > limitePct) {
        banner.className = 'risk-banner risk-high';
        banner.textContent = 'Alerta: ' + comprometimentoNovo.toFixed(1).replace('.', ',') + '% da renda ficaria comprometida (acima da referência de 35% da margem consignável). Risco alto de aperto no orçamento.';
      } else if (comprometimentoNovo > 25) {
        banner.className = 'risk-banner risk-warn';
        banner.textContent = 'Atenção: ' + comprometimentoNovo.toFixed(1).replace('.', ',') + '% do salário líquido comprometido (era ' + comprometimentoAtual.toFixed(1).replace('.', ',') + '%). Compare taxas de portabilidade antes de assinar.';
      } else {
        banner.className = 'risk-banner risk-ok';
        banner.textContent = 'Nível dentro da referência prudencial (' + comprometimentoNovo.toFixed(1).replace('.', ',') + '% do salário). Mesmo assim, avalie se a dívida é necessária e evite renovar prazos longos.';
      }
    }
    consigForm.addEventListener('input', updateConsigCalc);
    updateConsigCalc();
  }
})();
