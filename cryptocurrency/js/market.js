let capChart = document.getElementById('capChart').getContext('2d');

capChart = new Chart(capChart, {
  type: 'line',
  data: {
    labels: ["Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10", "Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10", "Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10"],
    datasets: [
      {
        label: ' Market Cap',
        data: [15, 20, 25, 20, 21, 17, 26, 15, 20, 25, 20, 21, 17, 26, 15, 20, 25, 20, 21, 17, 26],
        borderColor: '#17AECB',
        pointRadius: 0,
        lineTension: .1,
        pointHoverRadius: 5,
        pointBackgroundColor: '#13947D',
        pointStyle: 'circle',
        pointBorderColor: '#000',
        fill: false,
      },
      {
        label: ' 24H vOL',
        data: [15, 20, 25, 20, 21, 17, 26, 15, 20, 25, 20, 21, 17, 26, 15, 20, 25, 20, 21, 17, 26],
        borderColor: '#17AECB',
        pointRadius: 0,
        lineTension: .1,
        pointHoverRadius: 5,
        pointBackgroundColor: '#929292',
        pointStyle: 'circle',
        pointBorderColor: '#000',
        fill: false,
        type: 'bar',
      },
    ]
  },

  options: {
    maintainAspectRatio: false,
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
          titleTextColor: (context) => {
            return "#000";
          },
          labelTextColor: (context) => {
            return '#fff';
          },
          backgroundColor: "#000",
        },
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
  },
});