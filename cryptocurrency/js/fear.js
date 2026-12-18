let fearChart = document.getElementById('fearChart').getContext('2d');

fearChart = new Chart(fearChart, {
  type: 'line',
  data: {
    labels: ["2022-12-15", "2022-12-16", "2022-12-17", "2022-12-18", "2022-12-19", "2022-12-20", "2022-12-21"],
    datasets: [{
      label: ' ',
      data: [15, 20, 25, 20, 21, 17, 26],
      borderColor: '#3490DC',
      pointRadius: 5,
      pointHoverRadius: 5,
      pointBackgroundColor: '#3490DC',
      pointStyle: 'circle',
      fill: false,
    }]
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
          //This removes the tooltip title
          // title: function () { },
          titleTextColor: (context) => {
            return "#000";
          },
          label: (item) =>
            `${'           '}${item.formattedValue}`,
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