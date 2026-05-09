function initializeTemperatureChart() {
  const ctx = document.getElementById('temperatureChart');
  if (!ctx) return;

  const chartData = {
    labels: appData.temperaturas_historicas.map(item => item.mes),
    datasets: [{
      label: 'Temperatura Promedio',
      data: appData.temperaturas_historicas.map(item => item.temp),
      borderColor: '#1FB8CD',
      backgroundColor: 'rgba(31, 184, 205, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#1FB8CD',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7
    }, {
      label: 'Temperatura Máxima',
      data: appData.temperaturas_historicas.map(item => item.maxima),
      borderColor: '#FFC185',
      backgroundColor: 'rgba(255, 193, 133, 0.1)',
      borderWidth: 2,
      fill: false,
      tension: 0.4,
      pointBackgroundColor: '#FFC185',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6
    }, {
      label: `Límite Crítico (${CONSTANTS.limit_temp}°C)`,
      data: Array(12).fill(CONSTANTS.limit_temp),
      borderColor: '#B4413C',
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderDash: [5, 5],
      fill: false,
      pointRadius: 0,
      pointHoverRadius: 0
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: { size: 12 }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: { size: 14 },
        bodyFont: { size: 12 },
        cornerRadius: 8,
        padding: 12
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Período',
          font: { size: 14, weight: 'bold' }
        },
        grid: { display: false }
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Temperatura (°C)',
          font: { size: 14, weight: 'bold' }
        },
        min: 10,
        max: 40,
        grid: { color: 'rgba(0, 0, 0, 0.1)' }
      }
    }
  };

  appState.temperatureChart = new Chart(ctx, {
    type: 'line',
    data: chartData,
    options: chartOptions
  });

  // Inicializar controles de filtros
  initializeTemperatureFilters();
  updateTemperatureStats();
}

function initializeTemperatureFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      const period = parseInt(this.dataset.period);
      updateTemperatureChart(period);
    });
  });
}

function updateTemperatureChart(months) {
  const data = appData.temperaturas_historicas.slice(-months);
  
  appState.temperatureChart.data.labels = data.map(item => item.mes);
  appState.temperatureChart.data.datasets[0].data = data.map(item => item.temp);
  appState.temperatureChart.data.datasets[1].data = data.map(item => item.maxima);
  appState.temperatureChart.data.datasets[2].data = Array(data.length).fill(CONSTANTS.limit_temp);
  
  appState.temperatureChart.update();
  updateTemperatureStats(data);
}

function updateTemperatureStats(data = appData.temperaturas_historicas) {
  const temps = data.map(item => item.temp);
  const maxTemps = data.map(item => item.maxima);
  const minTemps = data.map(item => item.minima);
  
  const avgTemp = (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1);
  const maxTemp = Math.max(...maxTemps).toFixed(1);
  const minTemp = Math.min(...minTemps).toFixed(1);
  const daysOverLimit = maxTemps.filter(temp => temp > CONSTANTS.limit_temp).length;
  
  const tempAvg = document.getElementById('tempAvg');
  const tempMax = document.getElementById('tempMax');
  const tempMin = document.getElementById('tempMin');
  const daysOverLimitEl = document.getElementById('daysOverLimit');
  
  if (tempAvg) tempAvg.textContent = `${avgTemp}°C`;
  if (tempMax) tempMax.textContent = `${maxTemp}°C`;
  if (tempMin) tempMin.textContent = `${minTemp}°C`;
  if (daysOverLimitEl) daysOverLimitEl.textContent = `${daysOverLimit} días`;
}