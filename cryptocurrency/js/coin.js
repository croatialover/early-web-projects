$('.overview__slider').slick({
  arrows: false,
  autoplay: true,
  useTransform: false
})
$('.read__button').on('click', function () {
  $('.read__text').toggleClass('read__text--active')
  $('.read__more').toggleClass('read__more--active')
  $('.read__button').toggleClass('read__button--active')
  if ($('.read__button').hasClass('read__button--active')) {
    $('.read__button').text('Read less')
  } else {
    $('.read__button').text('Read more')
  }
})

let timesBtc = ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '']

let pricesBtc = [23, 453, 12, 454, 4312, 23, 453, 12, 454, 4312, 23, 453, 12, 454, 4312, 23, 453, 12, 454, 4312]

let btcChart = document.getElementById('btcChart').getContext('2d');

let btcGradient = btcChart.createLinearGradient(0, 0, 0, 400);

btcGradient.addColorStop(0, 'rgba(186,223,232,1)');
btcGradient.addColorStop(1, 'rgba(186,223,232,0.1)');

createBtcChart = new Chart(btcChart, {
  type: 'line',
  data: {
    labels: timesBtc,
    datasets: [{
      label: '$',
      data: pricesBtc,
      backgroundColor: btcGradient,
      borderColor: '#86B9F4',
      borderJoinStyle: 'round',
      borderCapStyle: 'round',
      borderWidth: 3,
      pointRadius: 0,
      pointHitRadius: 10,
      lineTension: .2,
      fill: true,
    }]
  },

  options: {

    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          //This removes the tooltip title
          title: function () { },
          labelTextColor: (context) => {
            return '#000';
          }
        },
        //this removes legend color
        displayColors: false,
        yPadding: 10,
        xPadding: 10,
        position: 'nearest',
        caretSize: 10,
        backgroundColor: 'rgba(255,255,255,.9)',
        bodyFontColor: '#303030',
        mode: 'index',
        intersect: false,
      },
      hover: {
        mode: 'nearest',
        intersect: true
      },
    },
    hover: {
      mode: 'nearest',
      intersect: true
    },
    scales: {
      y: {
        ticks: { color: '#17AECB', beginAtZero: true },
      },
      x: {
        display: false,
        ticks: { color: '#17AECB', beginAtZero: true },
        gridLines: {}
      },
    },
  }
});

function openCity(evt, cityName) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(cityName).style.display = "block";
  evt.currentTarget.className += " active";
}

var ctx = document.getElementById("pie-chart").getContext('2d');
createPie = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ["India", "China", "US", "Canada"],
    datasets: [{
      data: [25, 18, 26, 30],
      backgroundColor: [
        "#FE718E",
        "#FBBA6D",
        "#5CCFFE",
        "#8744E1"
      ],
      borderWidth: 0,
    }]
  },
  options: {
    hover: { mode: null },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: false
      },
      datalabels: {
        color: '#fff',
        font: {
          weight: 'bold',
          size: 45,
          family: 'Montserrat',
        },
        formatter: (value, context) => {
          const datapoints = context.chart.data.datasets[0].data;
          function totalSum(total, datapoint) {
            return total + datapoint;
          }
          const totalvalue = datapoints.reduce(totalSum, 0);
          const percentageValue = (value / totalvalue * 100).toFixed(2);
          const display = [`${percentageValue}%`]
          return display;
        }
      },
    }
  },
  plugins: [ChartDataLabels],
});
holdata = [1.234, 1.434, 1.534, 1.634, 1.334, 1.234, 1.434, 1.534, 1.634, 1.334, 1.234, 1.434, 1.534, 1.634, 1.334, 1.034, 1.434, 1.534, 1.334, 1.934, 0.3]
var ctx = document.getElementById("holdersGraph").getContext('2d');
createHol = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ["Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10", "Jul 11", "Jul 12", "Jul 13", "Jul 14", "Jul 15", "Jul 16", "Jul 17", "Jul 18", "Jul 19", "Jul 20", "Jul 21", "Jul 22", "Jul 23", "Jul 24", "Jul 25"],
    datasets: [{
      data: holdata,
      backgroundColor: [
        "#17AECB"
      ],
      borderWidth: 0,
      borderRadius: 10,
    }]
  },
  options: {
    hover: { mode: null },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          //This removes the tooltip title
          title: function () { },
          labelTextColor: (context) => {
            return '#000';
          },
        },
        displayColors: false,
        yPadding: 10,
        xPadding: 10,
        caretSize: 10,
        backgroundColor: 'rgba(255,255,255,.9)',
        bodyFontColor: '#303030',
      },
      hover: {
        mode: 'nearest',
        intersect: true
      },
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          display: false
        }
      }
    },
  },
});

var ctx = document.getElementById("tripleChart").getContext('2d');
tripleChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ["Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10"],
    datasets: [{
      label: " Twitter",
      data: [3320, 3320, 3320, 3320, 3320, 3320],
      backgroundColor: [
        "#17AECB"
      ],
      borderColor: "#17AECB",
      pointRadius: 0,
      lineTension: .2,
    },
    {
      label: " Reddit",
      data: [2600, 2600, 2600, 2600, 2600, 2600],
      backgroundColor: [
        "#EDF95C"
      ],
      borderColor: "#EDF95C",
      pointRadius: 0,
      lineTension: .2,
    },
    {
      label: " Github",
      data: [1930, 1930, 1930, 1930, 1930, 1930],
      backgroundColor: [
        "#638086"
      ],
      borderColor: "#638086",
      pointRadius: 0,
      lineTension: .2,
    }]
  },
  options: {
    elements: {
      point: {
        hoverRadius: 6,
      },
    },
    hover: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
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
        yPadding: 10,
        xPadding: 10,
        position: 'nearest',
        caretSize: 10,
        bodyFontColor: '#303030',
        mode: 'index',
        intersect: false,
      },
      hover: {
        mode: 'nearest',
        intersect: true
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

function tripleChartDown() {
  const imageLink = document.createElement('a');
  const canvas = document.getElementById('tripleChart');
  imageLink.download = 'tripleChart.png';
  imageLink.href = canvas.toDataURL('image/png');
  imageLink.click();
}

let githubChart = document.getElementById('githubChart').getContext('2d');

let gradient = githubChart.createLinearGradient(0, 0, 0, 400);

gradient.addColorStop(0, 'rgba(23, 174, 203, 0.6)');
gradient.addColorStop(1, 'rgba(217, 217, 217, 0.1)');

createGithubChart = new Chart(githubChart, {
  type: 'line',
  data: {
    labels: ["Jul 05", "Jul 06", "Jul 07", "Jul 08", "Jul 09", "Jul 10", "Jul 11", "Jul 12", "Jul 13", "Jul 14", "Jul 15", "Jul 16", "Jul 17", "Jul 18", "Jul 19", "Jul 20"],
    datasets: [{
      label: 'Trends',
      data: [231, 125, 265, 94, 105, 104, 254, 245, 543, 510, 720, 840, 743, 890, 756, 843],
      backgroundColor: gradient,
      borderColor: '#1E80C1',
      pointRadius: 0,
      lineTension: .4,
      fill: true,
    }]
  },

  options: {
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
  },
});

function githubDown() {
  const imageLink = document.createElement('a');
  const canvas = document.getElementById('githubChart');
  imageLink.download = 'githubGraph.png';
  imageLink.href = canvas.toDataURL('image/png');
  imageLink.click();
}

let telegramChart = document.getElementById('telegramChart').getContext('2d');

let telegram = telegramChart.createLinearGradient(0, 0, 0, 400);

telegram.addColorStop(0, 'rgba(23, 174, 203, 0.6)');
telegram.addColorStop(1, 'rgba(217, 217, 217, 0.1)');

telegramChart = new Chart(telegramChart, {
  type: 'line',
  data: {
    labels: ["Sep 05", "Sep 06", "Sep 07", "Sep 08", "Sep 09", "Sep 10", "Sep 11", "Sep 12", "Sep 13"],
    datasets: [{
      label: 'Trends',
      data: [543, 125, 587, 345, 542, 555, 598, 340, 987],
      backgroundColor: telegram,
      borderColor: '#18A0FB',
      borderWidth: 1,
      pointRadius: 0,
      lineTension: .4,
      fill: true,
    }]
  },

  options: {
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
  },
});

function telegramDown() {
  const imageLink = document.createElement('a');
  const canvas = document.getElementById('telegramChart');
  imageLink.download = 'telegramChart.png';
  imageLink.href = canvas.toDataURL('image/png');
  imageLink.click();
}

let graph = document.getElementById('graph').getContext('2d');

graph = new Chart(graph, {
  type: 'line',
  data: {
    labels: ["Sep 05", "Sep 06", "Sep 07", "Sep 08", "Sep 09", "Sep 10", "Sep 11", "Sep 12", "Sep 13"],
    datasets: [{
      data: [20, 84, 98, 45, 12, 52, 78, 64, 98],
      borderColor: '#17AECB',
      borderWidth: 2,
      pointRadius: 0,
      lineTension: 0,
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
  },
});


function graphDown() {
  const imageLink = document.createElement('a');
  const canvas = document.getElementById('graph');
  imageLink.download = 'graph.png';
  imageLink.href = canvas.toDataURL('image/png');
  imageLink.click();
}

let searchChart = document.getElementById('searchChart').getContext('2d');

searchChart = new Chart(searchChart, {
  type: 'line',
  data: {
    labels: ["Sep 05", "Sep 06", "Sep 07", "Sep 08", "Sep 09", "Sep 10", "Sep 11", "Sep 12", "Sep 13"],
    datasets: [{
      label: 'Search',
      data: [20, 84, 98, 45, 12, 52, 78, 64, 98],
      borderColor: '#CBAE17',
      borderWidth: 2,
      pointRadius: 0,
      lineTension: 0,
    },
    {
      label: 'Search',
      data: [43, 12, 76, 32, 98, 46, 87, 41, 23],
      borderColor: '#18F16F',
      borderWidth: 2,
      pointRadius: 0,
      lineTension: 0,
    }]
  },

  options: {
    maintainAspectRatio: false,
    elements: {
      point: {
        hoverRadius: 4,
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
  },
});

function searchChartDown() {
  const imageLink = document.createElement('a');
  const canvas = document.getElementById('searchChart');
  imageLink.download = 'searchChart.png';
  imageLink.href = canvas.toDataURL('image/png');
  imageLink.click();
}


$('.map-1').on("click", function () {
  $('.continent').removeClass('continent--active');
  $('.map__ceil').removeClass('map__ceil--active');
  $(this).addClass('continent--active');
  $('.map__north').addClass('map__ceil--active');
})
$('.map-2').on("click", function () {
  $('.continent').removeClass('continent--active');
  $('.map__ceil').removeClass('map__ceil--active');
  $(this).addClass('continent--active');
  $('.map__south').addClass('map__ceil--active');
})
$('.map-3').on("click", function () {
  $('.continent').removeClass('continent--active');
  $('.map__ceil').removeClass('map__ceil--active');
  $(this).addClass('continent--active');
  $('.map__africa').addClass('map__ceil--active');
})
$('.map-4').on("click", function () {
  $('.continent').removeClass('continent--active');
  $('.map__ceil').removeClass('map__ceil--active');
  $(this).addClass('continent--active');
  $('.map__euroasia').addClass('map__ceil--active');
})
$('.map-5').on("click", function () {
  $('.continent').removeClass('continent--active');
  $('.map__ceil').removeClass('map__ceil--active');
  $(this).addClass('continent--active');
  $('.map__australia').addClass('map__ceil--active');
})