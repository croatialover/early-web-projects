let AccountTradeChart = document.getElementById('account-chart').getContext('2d');

let AccountTradeGradient = AccountTradeChart.createLinearGradient(0, 0, 0, 400);

AccountTradeGradient.addColorStop(0, 'rgba(186,223,232,1)');
AccountTradeGradient.addColorStop(1, 'rgba(186,223,232,0.1)');

createAccountTradeChart = new Chart(AccountTradeChart, {
  type: 'line',
  data: {
    labels: ["04:00", "05:00", "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00"],
    datasets: [{
      label: '$',
      data: [448, 234, 342, 209, 123, 54, 309, 124, 233, 450],
      backgroundColor: AccountTradeGradient,
      borderColor: '#18A0FB',
      borderWidth: 2,
      pointRadius: 0,
      pointBackgroundColor: '#18A0FB',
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
          label: (item) =>
            `${'           '}${item.formattedValue}$`,
          labelTextColor: (context) => {
            return '#fff';
          },
          backgroundColor: "#fff",
        },
        caretSize: 10,
        bodyFontColor: '#303030',
        mode: 'index',
        intersect: false,
      },
    },
    responsive: true,
    scales: {
      y: {
        ticks: { beginAtZero: true },
      },
      x: {
        ticks: { beginAtZero: true },
        grid: {
          display: false,
        }
      }
    }
  }
});

var AccountTopPie = document.getElementById('account__pie-chart').getContext('2d');
createAccountTopPie = new Chart(AccountTopPie, {
  type: 'doughnut',
  data: {
    labels: ["TWT", "Uni", "Shib", "Many"],
    datasets: [{
      data: [345, 43, 21, 21],
      backgroundColor: [
        "#2A82C2",
        "#C24E2A",
        "#C2B32A",
        "#7F2AC2",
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

let popupBgCreate = document.querySelector('.create'); // Фон попап окна
let popupCreate = document.querySelector('.create__inner'); // Само окно
let openPopupButtonsCreate = document.querySelectorAll('.overview__aside-button--create'); // Кнопки для показа окна
let closePopupButtonCreate = document.querySelector('.create__close'); // Кнопка для скрытия окна

openPopupButtonsCreate.forEach((button) => { // Перебираем все кнопки
  button.addEventListener('click', (e) => { // Для каждой вешаем обработчик событий на клик
    e.preventDefault(); // Предотвращаем дефолтное поведение браузера
    popupBgCreate.classList.add('active'); // Добавляем класс 'active' для фона
    popupCreate.classList.add('active'); // И для самого окна
  })
});


closePopupButtonCreate.addEventListener('click', () => { // Вешаем обработчик на крестик
  popupBgCreate.classList.remove('active'); // Убираем активный класс с фона
  popupCreate.classList.remove('active'); // И с окна
});

document.addEventListener('click', (e) => { // Вешаем обработчик на весь документ
  if (e.target === popupBgCreate) { // Если цель клика - фот, то:
    popupBgCreate.classList.remove('active'); // Убираем активный класс с фона
    popupCreate.classList.remove('active'); // И с окна
  }
});


$('.create__button').on('click', function() {
  const name = document.querySelector('.create__input').value;
  const href = name
  let diff = $('.overview__aside-name:last').text()
  if (name != diff) {
    $('.overview__aside-item--create').append(
      `
        <li class="overview__aside-item">
          <a class="overview__aside-button overview__aside-button--link"
          href="#${href}">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M15.75 5.625H12.375V3.375C12.375 3.07663 12.2565 2.79048 12.0455 2.5795C11.8345 2.36853 11.5484 2.25 11.25 2.25H6.75C6.45163 2.25 6.16548 2.36853 5.9545 2.5795C5.74353 2.79048 5.625 3.07663 5.625 3.375V5.625H2.25C1.95163 5.625 1.66548 5.74353 1.4545 5.9545C1.24353 6.16548 1.125 6.45163 1.125 6.75V14.625C1.125 14.9234 1.24353 15.2095 1.4545 15.4205C1.66548 15.6315 1.95163 15.75 2.25 15.75H15.75C16.0484 15.75 16.3345 15.6315 16.5455 15.4205C16.7565 15.2095 16.875 14.9234 16.875 14.625V6.75C16.875 6.45163 16.7565 6.16548 16.5455 5.9545C16.3345 5.74353 16.0484 5.625 15.75 5.625ZM6.75 3.375H11.25V5.625H6.75V3.375ZM2.25 14.625V6.75H15.75V14.625H2.25Z"
              fill="black" />
          </svg>
          <p class="overview__aside-name">${name}</p>
          </a>
        </li>
      `
    )
    $('.account__content-portfolio').append(
      `
        <div class="account__portfolio-content account__portfolio-content--active account__portfolio-new" id="${href}">
          <div class="account__profile-box">
            <img class="account__profile-avatar" src="images/user.svg" alt="">
            <p class="account__profile-email">
              user@example.com
            </p>
            <div class="account__profit">
              <p class="account__profit-total">
                0$
              </p>
            </div>
          </div>
          <div class="account__portfolio-wrapper">
            <p class="account__portfolio-text">
              This portfolio is empty <br>
              Add any coins to get started
            </p>
            <div class="account__portfolio-button--wrapper">
              <button class="account__portfolio-button">
                Add new token
              </button>
            </div>
          </div>
        </div>
      `
    )
  } else {
    alert('Name used')
  }
  $('.overview__aside-button--link').on('click', function (e) {
    e.preventDefault();
    $('.overview__aside-button').removeClass('active')
    $(this).addClass('active')
    $('.account__portfolio-content').removeClass('account__portfolio-content--active');
    $($(this).attr('href')).addClass('account__portfolio-content--active');
  })
  let popupBgSelect = document.querySelector('.select'); // Фон попап окна
  let popupSelect = document.querySelector('.select__inner'); // Само окно
  let openPopupButtonsSelect = document.querySelectorAll('.account__portfolio-button'); // Кнопки для показа окна
  let closePopupButtonSelect = document.querySelectorAll('.select__close');

  openPopupButtonsSelect.forEach((button) => { // Перебираем все кнопки
    button.addEventListener('click', (e) => { // Для каждой вешаем обработчик событий на клик
      e.preventDefault(); // Предотвращаем дефолтное поведение браузера
      popupBgSelect.classList.add('active'); // Добавляем класс 'active' для фона
      popupSelect.classList.add('active'); // И для самого окна
    })
  });

  closePopupButtonSelect.forEach((button) => {
    button.addEventListener('click', (e) => { // Вешаем обработчик на крестик
      e.preventDefault();
      popupBgSelect.classList.remove('active'); // Убираем активный класс с фона
      popupSelect.classList.remove('active'); // И с окна
    })
  });
  document.addEventListener('click', (e) => { // Вешаем обработчик на весь документ
    if (e.target === popupBgSelect) { // Если цель клика - фот, то:
      popupBgSelect.classList.remove('active'); // Убираем активный класс с фона
      popupSelect.classList.remove('active'); // И с окна
    }
  });
})

$('.overview__aside-accordion').on('click', function () {
  if ($(this).parent().hasClass('overview__aside-wrapper--disabled')) {

  } else {
    $('.overview__aside-accordion').parent().removeClass('overview__aside-wrapper--active');
    $(this).parent().addClass('overview__aside-wrapper--active');
    $('.category__content').removeClass('category__content--active');
    $(this).addClass('category__content--active');
  }
});

$('.overview__aside-link').on('click', function (e) {
  e.preventDefault();
  $('.overview__aside-button').removeClass('active')
  $('.overview__aside-button--portfolio').addClass('active')
  $('.account__content').removeClass('account__content--active');
  $($(this).attr('href')).addClass('account__content--active');
  $('.account__portfolio-content').removeClass('account__portfolio-content--active');
  $('.account__portfolio-content--my').addClass('account__portfolio-content--active')
});

$('.account__profile-edit').on('click', function () {
  $('.overview__aside-wrapper').removeClass('overview__aside-wrapper--active')
  $('.overview__aside-link--settings').addClass('overview__aside-wrapper--active')
})

$('.overview__aside-link--profile').on('click', function () {
  $('.account__inner').addClass('overview__aside-wrapper--profile')
  $('.account__inner').removeClass('overview__aside-wrapper--portfolio')
  $('.account__inner').removeClass('overview__aside-wrapper--settings')
})
$('.overview__aside-link--portfolio').on('click', function () {
  $('.account__inner').removeClass('overview__aside-wrapper--profile')
  $('.account__inner').addClass('overview__aside-wrapper--portfolio')
  $('.account__inner').removeClass('overview__aside-wrapper--settings')
})
$('.overview__aside-link--settings').on('click', function () {
  $('.account__inner').removeClass('overview__aside-wrapper--profile')
  $('.account__inner').removeClass('overview__aside-wrapper--portfolio')
  $('.account__inner').addClass('overview__aside-wrapper--settings')
})

$('.overview__aside-button--link').on('click', function (e) {
  e.preventDefault();
  $('.overview__aside-button').removeClass('active')
  $(this).addClass('active')
  $('.account__portfolio-content').removeClass('account__portfolio-content--active');
  $($(this).attr('href')).addClass('account__portfolio-content--active');
})


let popupBgSelect = document.querySelector('.select'); // Фон попап окна
let popupSelect = document.querySelector('.select__inner'); // Само окно
let openPopupButtonsSelect = document.querySelectorAll('.account__portfolio-button'); // Кнопки для показа окна
let closePopupButtonSelect = document.querySelectorAll('.select__close');

openPopupButtonsSelect.forEach((button) => { // Перебираем все кнопки
  button.addEventListener('click', (e) => { // Для каждой вешаем обработчик событий на клик
    e.preventDefault(); // Предотвращаем дефолтное поведение браузера
    popupBgSelect.classList.add('active'); // Добавляем класс 'active' для фона
    popupSelect.classList.add('active'); // И для самого окна
  })
});

closePopupButtonSelect.forEach((button) => {
  button.addEventListener('click', (e) => { // Вешаем обработчик на крестик
    e.preventDefault();
    popupBgSelect.classList.remove('active'); // Убираем активный класс с фона
    popupSelect.classList.remove('active'); // И с окна
  })
});
document.addEventListener('click', (e) => { // Вешаем обработчик на весь документ
  if (e.target === popupBgSelect) { // Если цель клика - фот, то:
    popupBgSelect.classList.remove('active'); // Убираем активный класс с фона
    popupSelect.classList.remove('active'); // И с окна
  }
});