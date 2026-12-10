const form = document.querySelector('#booking-form');
const service = document.querySelector('#service');
const doctor = document.querySelector('#doctor');
const serviceStep = document.querySelector('#service-step');
const timeStep = document.querySelector('#time-step');
const confirmStep = document.querySelector('#confirm-step');
const done = document.querySelector('#done');
const progress = document.querySelector('#step');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const days = document.querySelector('#days');
const times = document.querySelector('#times');
const summary = document.querySelector('#summary');
const schedules = [
  ['Терапевт А', 'Терапевт Б'],
  ['Гигиенист А', 'Гигиенист Б'],
  ['Детский стоматолог А', 'Детский стоматолог Б'],
];
const dayLabels = ['Понедельник', 'Среда', 'Пятница'];
const timeOptions = [
  ['10:30', '12:00', '16:30'],
  ['11:00', '14:30', '18:00'],
  ['10:00', '13:30', '17:00'],
];
const labels = ['Выбрать время', 'Проверить запись', 'Подтвердить в демо'];
let step = 0;

function updateDoctors() {
  doctor.replaceChildren(...schedules[service.selectedIndex].map(name => new Option(name)));
}

function renderOptions(container, name, options) {
  container.replaceChildren(...options.map((value, index) => {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    const text = document.createElement('span');
    radio.type = 'radio';
    radio.name = name;
    radio.value = value;
    radio.defaultChecked = index === 0;
    radio.required = true;
    text.textContent = value;
    label.append(radio, text);
    return label;
  }));
}

function updateTimes() {
  const idx = dayLabels.indexOf(form.elements.day.value);
  const schedule = (idx + doctor.selectedIndex) % timeOptions.length;
  renderOptions(times, 'time', timeOptions[schedule]);
}

function details() {
  return [
    ['Услуга', service.value],
    ['Врач', doctor.value],
    ['Когда', form.elements.day.value + ', ' + form.elements.time.value],
  ];
}

function showStep(position, focus = true) {
  step = position;
  progress.textContent = 'Шаг ' + (step + 1) + ' из 3';
  serviceStep.hidden = serviceStep.disabled = step !== 0;
  timeStep.hidden = timeStep.disabled = step !== 1;
  confirmStep.hidden = step !== 2;
  back.hidden = step === 0;
  next.textContent = labels[step];
  if (step === 2) {
    summary.replaceChildren(...details().map(([title, value]) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = title;
      description.textContent = value;
      row.append(term, description);
      return row;
    }));
  }
  if (focus) [service, timeStep.querySelector('legend'), confirmStep.querySelector('h3')][step].focus();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (step === 0) updateTimes();
  if (step < 2) {
    showStep(step + 1);
    return;
  }
  const time = details()[2][1];
  form.hidden = progress.hidden = true;
  done.hidden = false;
  document.querySelector('#result').textContent = service.value + ' · ' + doctor.value + ' · ' + time;
  document.querySelector('#reminder').textContent = 'Ваш приём в «Космике» — ' + time.toLowerCase() + '. Ул. Типанова, 27/39, ТК «Космос», 2 этаж.';
  done.querySelector('h3').focus();
});

service.addEventListener('change', updateDoctors);
days.addEventListener('change', updateTimes);
back.addEventListener('click', () => showStep(step - 1));
document.querySelector('#reset').addEventListener('click', () => {
  form.reset();
  updateDoctors();
  updateTimes();
  form.hidden = progress.hidden = false;
  done.hidden = true;
  showStep(0);
});

updateDoctors();
renderOptions(days, 'day', dayLabels);
updateTimes();
showStep(0, false);
