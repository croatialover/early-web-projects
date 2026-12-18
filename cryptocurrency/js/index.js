let btcChartMini = document.getElementById('bitcoinGraphMini').getContext('2d');

let gradient = btcChartMini.createLinearGradient(0, 0, 0, 400);

document.querySelector("#count-input").addEventListener("keypress", function (evt) {
  if (evt.which != 8 && evt.which != 0 && evt.which < 48 || evt.which > 57) {
    evt.preventDefault();
  }
});

function countRows() {
  let countInput = document.getElementById("count-input");
  let count = countInput.value;

  let classes = $(".table__line").children(); // replace "some-class" with the actual class name of the elements you want to compare with
  console.log(classes);
  for (let i = 0; i < classes.length; i++) {
    if (i < count) {
      classes[i].style.display = "table-row";
    } else {
      classes[i].style.display = "none";
    }
  }
}


// Get the table element and its tbody
const table = document.querySelector('.table');
const tbody = table.querySelector('tbody');

// Get the table headers
const ths = table.querySelectorAll('thead td');

// Define a function to sort the table rows based on the selected column
function sortTable(columnIndex, ascending) {
  const rows = Array.from(tbody.querySelectorAll('tr'));

  // Sort the rows based on the cell value in the selected column
  rows.sort((rowA, rowB) => {
    const cellA = rowA.querySelectorAll('td')[columnIndex];
    const cellB = rowB.querySelectorAll('td')[columnIndex];
    const valueA = cellA.textContent.trim();
    const valueB = cellB.textContent.trim();

    if (valueA === valueB) {
      return 0;
    }

    if (ascending) {
      return valueA > valueB ? 1 : -1;
    } else {
      return valueA > valueB ? -1 : 1;
    }
  });

  // Append the sorted rows back to the tbody
  rows.forEach(row => tbody.appendChild(row));
}

// Add click event listeners to the table headers
ths.forEach((th, index) => {
  th.addEventListener('click', () => {
    // Determine the sort direction based on the current class of the header
    const isAscending = th.classList.contains('ascending');
    sortTable(index, !isAscending);

    // Toggle the class to show the current sort direction
    th.classList.toggle('ascending');
    th.classList.toggle('descending');
  });
});

gradient.addColorStop(0, 'rgba(64, 182, 167, 0.3)');
gradient.addColorStop(1, 'rgba(255, 255, 255, 1)');

createBtcChartMini = new Chart(btcChartMini, {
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


$('.tablesettings__link--filt').on('click', function () {
  $('.tablefilter').addClass('tablefilter--active')
})

$('.cap-1').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-1">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-cap-1">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-1').on('click', function () {
    $(this).parent().remove();
    $('.cap-1').removeAttr('disabled')
    $('.cap-1').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-1').on('click', function () {
    $('.tablefilter__field-button--cap-1').remove();
    $('.cap-1').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.cap-2').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-2">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-cap-2">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-2').on('click', function () {
    $(this).parent().remove();
    $('.cap-2').removeAttr('disabled')
    $('.cap-2').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-2').on('click', function () {
    $('.tablefilter__field-button--cap-2').remove();
    $('.cap-2').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})
$('.cap-3').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-3">
        ${tableTempText}
        <button class="tablefilter__field-close  tablefilter__field-close-cap-3">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-3').on('click', function () {
    $(this).parent().remove();
    $('.cap-3').removeAttr('disabled')
    $('.cap-3').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-3').on('click', function () {
    $('.tablefilter__field-button--cap-3').remove();
    $('.cap-3').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.cap-4').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-4">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-cap-4">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-4').on('click', function () {
    $(this).parent().remove();
    $('.cap-4').removeAttr('disabled')
    $('.cap-4').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-4').on('click', function () {
    $('.tablefilter__field-button--cap-4').remove();
    $('.cap-4').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.cap-5').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-5">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-cap-5">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-5').on('click', function () {
    $(this).parent().remove();
    $('.cap-5').removeAttr('disabled')
    $('.cap-5').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-5').on('click', function () {
    $('.tablefilter__field-button--cap-5').remove();
    $('.cap-5').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.cap-6').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-6">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-cap-6">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-6').on('click', function () {
    $(this).parent().remove();
    $('.cap-6').removeAttr('disabled')
    $('.cap-6').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-6').on('click', function () {
    $('.tablefilter__field-button--cap-6').remove();
    $('.cap-6').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.cap-7').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-7">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-cap-7">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-7').on('click', function () {
    $(this).parent().remove();
    $('.cap-7').removeAttr('disabled')
    $('.cap-7').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-7').on('click', function () {
    $('.tablefilter__field-button--cap-7').remove();
    $('.cap-7').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.cap-8').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--cap-8">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-cap-8">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-cap-8').on('click', function () {
    $(this).parent().remove();
    $('.cap-8').removeAttr('disabled')
    $('.cap-8').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-cap-8').on('click', function () {
    $('.tablefilter__field-button--cap-8').remove();
    $('.cap-8').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.trade-1').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--trade-1">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-trade-1">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-trade-1').on('click', function () {
    $(this).parent().remove();
    $('.trade-1').removeAttr('disabled')
    $('.trade-1').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-trade-1').on('click', function () {
    $('.tablefilter__field-button--trade-1').remove();
    $('.trade-1').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.trade-2').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--trade-2">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-trade-2">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-trade-2').on('click', function () {
    $(this).parent().remove();
    $('.trade-2').removeAttr('disabled')
    $('.trade-2').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-trade-2').on('click', function () {
    $('.tablefilter__field-button--trade-2').remove();
    $('.trade-2').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.trade-3').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--trade-3">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-trade-3">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-trade-3').on('click', function () {
    $(this).parent().remove();
    $('.trade-3').removeAttr('disabled')
    $('.trade-3').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-trade-3').on('click', function () {
    $('.tablefilter__field-button--trade-3').remove();
    $('.trade-3').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.trade-4').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--trade-4">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-trade-4">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-trade-4').on('click', function () {
    $(this).parent().remove();
    $('.trade-4').removeAttr('disabled')
    $('.trade-4').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-trade-4').on('click', function () {
    $('.tablefilter__field-button--trade-4').remove();
    $('.trade-4').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.trade-5').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--trade-5">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-trade-5">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-trade-5').on('click', function () {
    $(this).parent().remove();
    $('.trade-5').removeAttr('disabled')
    $('.trade-5').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-trade-5').on('click', function () {
    $('.tablefilter__field-button--trade-5').remove();
    $('.trade-5').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.change-1').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--change-1">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-change-1">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-change-1').on('click', function () {
    $(this).parent().remove();
    $('.change-1').removeAttr('disabled')
    $('.change-1').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-change-1').on('click', function () {
    $('.tablefilter__field-button--change-1').remove();
    $('.change-1').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.change-2').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--change-2">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-change-2">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-change-2').on('click', function () {
    $(this).parent().remove();
    $('.change-2').removeAttr('disabled')
    $('.change-2').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-change-2').on('click', function () {
    $('.tablefilter__field-button--change-2').remove();
    $('.change-2').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.change-3').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--change-3">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-change-3">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-change-3').on('click', function () {
    $(this).parent().remove();
    $('.change-3').removeAttr('disabled')
    $('.change-3').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-change-3').on('click', function () {
    $('.tablefilter__field-button--change-3').remove();
    $('.change-3').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.change-4').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--change-4">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-change-4">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-change-4').on('click', function () {
    $(this).parent().remove();
    $('.change-4').removeAttr('disabled')
    $('.change-4').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-change-4').on('click', function () {
    $('.tablefilter__field-button--change-4').remove();
    $('.change-4').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.change-5').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--change-5">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-change-5">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-change-5').on('click', function () {
    $(this).parent().remove();
    $('.change-5').removeAttr('disabled')
    $('.change-5').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-change-5').on('click', function () {
    $('.tablefilter__field-button--change-5').remove();
    $('.change-5').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.change-6').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--change-6">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-change-6">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-change-6').on('click', function () {
    $(this).parent().remove();
    $('.change-6').removeAttr('disabled')
    $('.change-6').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-change-6').on('click', function () {
    $('.tablefilter__field-button--change-6').remove();
    $('.change-6').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.from-1').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--from-1">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-from-1">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-from-1').on('click', function () {
    $(this).parent().remove();
    $('.from-1').removeAttr('disabled')
    $('.from-1').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-from-1').on('click', function () {
    $('.tablefilter__field-button--from-1').remove();
    $('.from-1').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.from-2').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--from-2">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-from-2">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-from-2').on('click', function () {
    $(this).parent().remove();
    $('.from-2').removeAttr('disabled')
    $('.from-2').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-from-2').on('click', function () {
    $('.tablefilter__field-button--from-2').remove();
    $('.from-2').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.from-3').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--from-3">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-from-3">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-from-3').on('click', function () {
    $(this).parent().remove();
    $('.from-3').removeAttr('disabled')
    $('.from-3').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-from-3').on('click', function () {
    $('.tablefilter__field-button--from-3').remove();
    $('.from-3').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.from-4').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--from-4">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-from-4">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-from-4').on('click', function () {
    $(this).parent().remove();
    $('.from-4').removeAttr('disabled')
    $('.from-4').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-from-4').on('click', function () {
    $('.tablefilter__field-button--from-4').remove();
    $('.from-4').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.from-5').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--from-5">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-from-5">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-from-5').on('click', function () {
    $(this).parent().remove();
    $('.from-5').removeAttr('disabled')
    $('.from-5').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-from-5').on('click', function () {
    $('.tablefilter__field-button--from-5').remove();
    $('.from-5').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.from-6').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--from-6">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-from-6">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-from-6').on('click', function () {
    $(this).parent().remove();
    $('.from-6').removeAttr('disabled')
    $('.from-6').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-from-6').on('click', function () {
    $('.tablefilter__field-button--from-6').remove();
    $('.from-6').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.from-7').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--from-7">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-from-7">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-from-7').on('click', function () {
    $(this).parent().remove();
    $('.from-7').removeAttr('disabled')
    $('.from-7').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-from-7').on('click', function () {
    $('.tablefilter__field-button--from-7').remove();
    $('.from-7').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.hol-1').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--hol-1">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-hol-1">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-hol-1').on('click', function () {
    $(this).parent().remove();
    $('.hol-1').removeAttr('disabled')
    $('.hol-1').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-hol-1').on('click', function () {
    $('.tablefilter__field-button--hol-1').remove();
    $('.hol-1').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.hol-2').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--hol-2">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-hol-2">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-hol-2').on('click', function () {
    $(this).parent().remove();
    $('.hol-2').removeAttr('disabled')
    $('.hol-2').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-hol-2').on('click', function () {
    $('.tablefilter__field-button--hol-2').remove();
    $('.hol-2').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.hol-3').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--hol-3">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-hol-3">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-hol-3').on('click', function () {
    $(this).parent().remove();
    $('.hol-3').removeAttr('disabled')
    $('.hol-3').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-hol-3').on('click', function () {
    $('.tablefilter__field-button--hol-3').remove();
    $('.hol-3').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.hol-4').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--hol-4">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-hol-4">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-hol-4').on('click', function () {
    $(this).parent().remove();
    $('.hol-4').removeAttr('disabled')
    $('.hol-4').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-hol-4').on('click', function () {
    $('.tablefilter__field-button--hol-4').remove();
    $('.hol-4').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.hol-5').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--hol-5">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-hol-5">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-hol-5').on('click', function () {
    $(this).parent().remove();
    $('.hol-5').removeAttr('disabled')
    $('.hol-5').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-hol-5').on('click', function () {
    $('.tablefilter__field-button--hol-5').remove();
    $('.hol-5').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.numhol-1').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--numhol-1">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-numhol-1">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-numhol-1').on('click', function () {
    $(this).parent().remove();
    $('.numhol-1').removeAttr('disabled')
    $('.numhol-1').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-numhol-1').on('click', function () {
    $('.tablefilter__field-button--numhol-1').remove();
    $('.numhol-1').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.numhol-2').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--numhol-2">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-numhol-2">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-numhol-2').on('click', function () {
    $(this).parent().remove();
    $('.numhol-2').removeAttr('disabled')
    $('.numhol-2').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-numhol-2').on('click', function () {
    $('.tablefilter__field-button--numhol-2').remove();
    $('.numhol-2').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.numhol-3').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--numhol-3">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-numhol-3">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-numhol-3').on('click', function () {
    $(this).parent().remove();
    $('.numhol-3').removeAttr('disabled')
    $('.numhol-3').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-numhol-3').on('click', function () {
    $('.tablefilter__field-button--numhol-3').remove();
    $('.numhol-3').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.numhol-4').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--numhol-4">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-numhol-4">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-numhol-4').on('click', function () {
    $(this).parent().remove();
    $('.numhol-4').removeAttr('disabled')
    $('.numhol-4').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-numhol-4').on('click', function () {
    $('.tablefilter__field-button--numhol-4').remove();
    $('.numhol-4').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.numhol-5').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--numhol-5">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-numhol-5">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-numhol-5').on('click', function () {
    $(this).parent().remove();
    $('.numhol-5').removeAttr('disabled')
    $('.numhol-5').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-numhol-5').on('click', function () {
    $('.tablefilter__field-button--numhol-5').remove();
    $('.numhol-5').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.lead-1').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--lead-1">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-lead-1">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-lead-1').on('click', function () {
    $(this).parent().remove();
    $('.lead-1').removeAttr('disabled')
    $('.lead-1').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-lead-1').on('click', function () {
    $('.tablefilter__field-button--lead-1').remove();
    $('.lead-1').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.lead-2').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--lead-2">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-lead-2">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-lead-2').on('click', function () {
    $(this).parent().remove();
    $('.lead-2').removeAttr('disabled')
    $('.lead-2').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-lead-2').on('click', function () {
    $('.tablefilter__field-button--lead-2').remove();
    $('.lead-2').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.lead-3').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--lead-3">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-lead-3">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-lead-3').on('click', function () {
    $(this).parent().remove();
    $('.lead-3').removeAttr('disabled')
    $('.lead-3').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-lead-3').on('click', function () {
    $('.tablefilter__field-button--lead-3').remove();
    $('.lead-3').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.lead-4').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--lead-4">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-lead-4">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-lead-4').on('click', function () {
    $(this).parent().remove();
    $('.lead-4').removeAttr('disabled')
    $('.lead-4').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-lead-4').on('click', function () {
    $('.tablefilter__field-button--lead-4').remove();
    $('.lead-4').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.lead-5').on('click', function () {
  let tableTempText = $(this).text();

  $('.tablefilter__field').append(`
      <div class="tablefilter__field-button tablefilter__field-button--active tablefilter__field-button--lead-5">
        ${tableTempText}
        <button class="tablefilter__field-close tablefilter__field-close-lead-5">
          <img src="images/table-delete.svg" alt="">
        </button>
      </div> 
    `)

  $(this).attr('disabled', 'disabled')
  $(this).parent().addClass('tablefilter__button-wrapper--active')
  $('.tablefilter__field-close-lead-5').on('click', function () {
    $(this).parent().remove();
    $('.lead-5').removeAttr('disabled')
    $('.lead-5').parent().removeClass('tablefilter__button-wrapper--active')
  })
  $('.tablefilter__field-button--close-lead-5').on('click', function () {
    $('.tablefilter__field-button--lead-5').remove();
    $('.lead-5').removeAttr('disabled')
    $(this).parent().removeClass('tablefilter__button-wrapper--active')
  })
})

$('.tablefilter__cancel').on('click', function () {
  $('.tablesettings__link--filt p').text(0);
  $('.tablefilter__button').parent().removeClass('tablefilter__button-wrapper--active')
  $('.tablefilter__button').removeAttr('disabled')
  $('.tablefilter__field-button').remove();
  $('.tablefilter').removeClass('tablefilter--active')
})

$('.tablefilter__button-restart').on('click', function () {
  $('.tablefilter__button').parent().removeClass('tablefilter__button-wrapper--active')
  $('.tablefilter__button').removeAttr('disabled')
  $('.tablefilter__field-button').remove();
})

$('.tablefilter__apply').on('click', function () {
  const box = $('.tablefilter__field').children().length;
  $('.tablesettings__link--filt p').text(box);
  $('.tablefilter').removeClass('tablefilter--active');
})

$('.tablefilter__close').on('click', function () {
  const box = $('.tablefilter__field').children().length;
  $('.tablesettings__link--filt p').text(box);
  $('.tablefilter').removeClass('tablefilter--active')
})

