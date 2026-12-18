let btcGraphMiniSeeLose = document.getElementById('bitcoinGraphMiniSeeLose').getContext('2d');

let gradient = btcGraphMiniSeeLose.createLinearGradient(0, 0, 0, 400);

gradient.addColorStop(0, 'rgba(64, 182, 167, 0.3)');
gradient.addColorStop(1, 'rgba(255, 255, 255, 1)');

createBtcGraphMiniSeeLose = new Chart(btcGraphMiniSeeLose, {
  type: 'line',
  data: {
    labels: times,
    datasets: [{
      label: '$',
      data: prices,
      backgroundColor: gradient,
      borderColor: '#40B6A7',
      borderJoinStyle: 'round',
      borderCapStyle: 'round',
      borderWidth: 1,
      pointRadius: 0,
      pointHitRadius: 0,
      lineTension: 0.1,
      fill: true,
    }]
  },

  options: {

    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: false
      }
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        display: false,
      }
    },
  }
});