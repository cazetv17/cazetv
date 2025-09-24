const form = document.getElementById('carbon-form');
const resultSection = document.getElementById('result');
const carbonResult = document.getElementById('carbon-result');
const carbonMessage = document.getElementById('carbon-message');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Pega os valores do formulário
  const carKm = parseFloat(document.getElementById('car-km').value) || 0;
  const busKm = parseFloat(document.getElementById('bus-km').value) || 0;
  const walkKm = parseFloat(document.getElementById('walk-km').value) || 0;
  const electricity = parseFloat(document.getElementById('electricity').value) || 0;
  const meatMeals = parseInt(document.getElementById('meat-meals').value) || 0;

  // Valida entradas
  if (carKm < 0 || busKm < 0 || walkKm < 0 || electricity < 0 || meatMeals < 0 || meatMeals > 21) {
    alert('Por favor, preencha todos os campos corretamente.');
    return;
  }

  // Cálculos aproximados para pegada anual em kg CO2

  // Transporte (baseado em kg CO2 por km)
  const carFactor = 0.21; // carro comum gasolina
  const busFactor = 0.10; // ônibus por passageiro
  const walkFactor = 0; // sem emissão

  // Energia elétrica (kg CO2 por kWh) média Brasil ~0.1
  const electricityFactor = 0.1;

  // Carne vermelha (kg CO2 por refeição)
  const meatFactor = 7.0;

  // Pegada anual (365 dias)
  const transportCO2 = (carKm * carFactor + busKm * busFactor + walkKm * walkFactor) * 365;
  const electricityCO2 = electricity * electricityFactor * 12;
  const meatCO2 = meatMeals * meatFactor * 52;

  const totalCO2 = transportCO2 + electricityCO2 + meatCO2;

  // Mensagens baseadas no resultado
  let message = '';
  let color = '';

  if (totalCO2 < 3000) {
    message = 'Sua pegada de carbono está abaixo da média. Continue com bons hábitos!';
    color = '#27ae60'; // verde escuro
  } else if (totalCO2 < 7000) {
    message = 'Sua pegada de carbono está na média. Pequenas mudanças podem reduzir bastante.';
    color = '#f1c40f'; // amarelo
  } else {
    message = 'Sua pegada de carbono está alta. Recomendamos repensar seus hábitos para o planeta.';
    color = '#e74c3c'; // vermelho
  }

  // Exibe resultado
  carbonResult.textContent = `${totalCO2.toFixed(0)} kg CO₂ / ano`;
  carbonResult.style.color = color;
  carbonMessage.textContent = message;
  carbonMessage.style.color = color;

  resultSection.classList.remove('hidden');
});

