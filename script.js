const form = document.getElementById('timer-form');
const timersList = document.getElementById('timers-list');
const audio = document.getElementById('timer-audio');

let timers = [];

function pad(num) {
  return num.toString().padStart(2, '0');
}

function renderTimers() {
  timersList.innerHTML = '';
  timers.forEach((timer, idx) => {
    const li = document.createElement('li');
    li.className = 'timer-item';

    if (timer.ended) {
      li.classList.add('timer-ended');
      li.innerHTML = `
        <div class="timer-up-msg">Timer Is Up !</div>
        <button class="stop" data-idx="${idx}">Stop Timer</button>
      `;
    } else {
      li.innerHTML = `
        <span>Time left: ${pad(timer.hours)}h ${pad(timer.minutes)}m ${pad(timer.seconds)}s</span>
        <div class="timer-controls">
          <button class="delete" data-idx="${idx}">Delete</button>
        </div>
      `;
    }

    timersList.appendChild(li);
  });
}

function tickTimer(idx) {
  let timer = timers[idx];
  if (timer.ended) return;

  if (timer.seconds > 0) {
    timer.seconds--;
  } else if (timer.minutes > 0) {
    timer.minutes--;
    timer.seconds = 59;
  } else if (timer.hours > 0) {
    timer.hours--;
    timer.minutes = 59;
    timer.seconds = 59;
  } else {
    timer.ended = true;
    clearInterval(timer.interval); // Stop timer interval
    playAudio();
    renderTimers();
    return;
  }
  renderTimers();
}

function playAudio() {
  audio.currentTime = 0;
  audio.play();
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let hours = parseInt(form.hours.value) || 0;
  let minutes = parseInt(form.minutes.value) || 0;
  let seconds = parseInt(form.seconds.value) || 0;

  if (hours + minutes + seconds === 0) return;
  if (minutes > 59 || seconds > 59) return;

  let timerObj = {
    hours,
    minutes,
    seconds,
    ended: false,
    interval: null,
  };
  timerObj.interval = setInterval(() => tickTimer(timers.indexOf(timerObj)), 1000);
  timers.push(timerObj);
  renderTimers();
  form.reset();
});

timersList.addEventListener('click', function (e) {
  let idx = e.target.getAttribute('data-idx');
  if (e.target.classList.contains('delete') || e.target.classList.contains('stop')) {
    clearInterval(timers[idx].interval);
    timers.splice(idx, 1);
    renderTimers();
  }
});
