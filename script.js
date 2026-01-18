
let timer = null;
let seconds = 0;              
let finalSessionTime = 0;     
let distractions = [];
let sessionEnded = false;


const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const endBtn = document.getElementById("endBtn");
const summaryBtn = document.getElementById("summaryBtn");

const distractionButtons = document.querySelectorAll(".distraction-buttons button");

const totalTimeEl = document.getElementById("totalTime");
const distractionCountEl = document.getElementById("distractionCount");
const commonDistractionEl = document.getElementById("commonDistraction");
const focusScoreEl = document.getElementById("focusScore");



const themebtn = document.getElementById('themeBtn');
const themes = ['light', 'dark', 'purple', 'ocean', 'forest','sky'];

let index = 0;

themebtn.addEventListener('click', () => {
  index = (index + 1) % themes.length;

  document.body.setAttribute('data-theme', themes[index]);


  const symbols = ['☀️', '🌙', '🎨', '🌊', '🌿', '🪂'];
  themebtn.innerHTML = symbols[index];

});

function formatTime(time) {
  const mins = Math.floor(time / 60);
  const secs = time % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}


startBtn.addEventListener("click", () => {
  if (timer) return;

 
  seconds = 0;
  finalSessionTime = 0;
  distractions = [];
  sessionEnded = false;

  timerDisplay.textContent = formatTime(0);

  startBtn.disabled = true;
  pauseBtn.disabled = false;
  endBtn.disabled = false;
  summaryBtn.disabled = true;

  timer = setInterval(() => {
    seconds++;
    timerDisplay.textContent = formatTime(seconds);
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;

  startBtn.disabled = false;
  pauseBtn.disabled = true;
});

endBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;


  finalSessionTime = seconds;
  sessionEnded = true;


  seconds = 0;
  timerDisplay.textContent = formatTime(0);

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  endBtn.disabled = true;
  summaryBtn.disabled = false;
});


summaryBtn.addEventListener("click", () => {
  if (!sessionEnded) return;


  totalTimeEl.textContent = formatTime(finalSessionTime);

 
  distractionCountEl.textContent = distractions.length;


  if (distractions.length === 0) {
    commonDistractionEl.textContent = "None";
  } else {
    const map = {};
    distractions.forEach(d => {
      map[d.type] = (map[d.type] || 0) + 1;
    });
    commonDistractionEl.textContent =
      Object.keys(map).reduce((a, b) => map[a] > map[b] ? a : b);
  }


  const focusScore =
    finalSessionTime === 0
      ? 0
      : Math.max(0, 100 - distractions.length * 5);

  focusScoreEl.textContent = focusScore + "%";
});


distractionButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!timer || sessionEnded) return;

    distractions.push({
      type: btn.dataset.type,
      time: formatTime(seconds)
    });
  });
});

timerDisplay.textContent = formatTime(0);
pauseBtn.disabled = true;
endBtn.disabled = true;
summaryBtn.disabled = true;
