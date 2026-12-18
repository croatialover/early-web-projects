let tradeChart = document.getElementById('trade').getContext('2d');

let tradeGradient = tradeChart.createLinearGradient(0, 0, 0, 400);

tradeGradient.addColorStop(0, 'rgba(186,223,232,1)');
tradeGradient.addColorStop(1, 'rgba(186,223,232,0.1)');

createTradeChart = new Chart(tradeChart, {
  type: 'line',
  data: {
    labels: ["Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10", "Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10", "Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10"],
    datasets: [{
      label: '$',
      data: [154, 20423, 25543, 20534, 2176, 1765, 2631, 15543, 2076, 25240, 2760, 27561, 152347, 26765, 15435, 3620, 27635, 28780, 20901, 13147, 26342],
      backgroundColor: tradeGradient,
      borderColor: '#18A0FB',
      borderWidth: 2,
      pointRadius: 0,
      lineTension: .2,
      fill: true,
    }]
  },

  options: {
    maintainAspectRatio: false,
    elements: {
      point: {
        hoverRadius: 3,
      },
    },
    hover: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          //This removes the tooltip title
          // title: function () { },
          titleTextColor: (context) => {
            return "#000";
          },
          labelTextColor: (context) => {
            return '#fff';
          },
          backgroundColor: "#fff",
        },
        displayColors: false,
        yPadding: 10,
        xPadding: 10,
        caretSize: 10,
        bodyFontColor: '#303030',
        mode: 'index',
        intersect: false,
      },
    },
    responsive: true,
    scales: {
      y: {
        ticks: { color: '#B4B4B4', beginAtZero: true },
      },
      x: {
        ticks: { color: '#B4B4B4', beginAtZero: true },
        grid: {
          display: false,
        }
      }
    }
  }
});

var topPie = document.getElementById('topPie').getContext('2d');
createTopPie = new Chart(topPie, {
  type: 'doughnut',
  data: {
    labels: ["$", "$", "$", "$", "$", "$", "$", "$", "$"],
    datasets: [{
      data: [10.26, 10.26, 12.26, 16.26, 41.26, 68.26, 185.26, 418.26, 5.26],
      backgroundColor: [
        "#7F3CE0",
        "#BA9F33",
        "#5B9BF4",
        "#F2C024",
        "#2775CA",
        "#53AE94",
        "#ECEFF0",
        "#F7931A",
        "#E83219",
      ],
      borderWidth: 3,
    }]
  },
  options: {
    plugins: {
      tooltip: {
        callbacks: {
          //This removes the tooltip title
          title: function () { },
          label: (item) =>
            `${'$'}${item.formattedValue}b`,
          labelTextColor: (context) => {
            return '#000';
          }
        },
        //this removes legend color
        displayColors: false,
        yPadding: 10,
        xPadding: 10,
        caretSize: 10,
        backgroundColor: '#fff',
        bodyFontColor: '#303030',
        caretSize: 0,
        borderColor: '#DADADA',
        borderWidth: 1
      },
      legend: {
        display: false
      },
      datalabels: {
        display: false,
      },
    },
    hover: { mode: null },
  },
});
