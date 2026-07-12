const morseMap = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "'": ".----.",
  "!": "-.-.--",
  "/": "-..-.",
  "(": "-.--.",
  ")": "-.--.-",
  "&": ".-...",
  ":": "---...",
  ";": "-.-.-.",
  "=": "-...-",
  "+": ".-.-.",
  "-": "-....-",
  "_": "..--.-",
  '"': ".-..-.",
  "$": "...-..-",
  "@": ".--.-.",
  " ": "/",
};

const reverseMorseMap = Object.entries(morseMap).reduce((acc, [key, value]) => {
  acc[value] = key;
  return acc;
}, {});

function convertTextToMorse(text) {
  return text
    .toUpperCase()
    .split("")
    .map((char) => morseMap[char] || "")
    .filter(Boolean)
    .join(" ");
}

const quizStartBtn = document.getElementById("quizStart");
const quizDisplay = document.getElementById("quizDisplay");
const quizAnswer = document.getElementById("quizAnswer");
const submitAnswerBtn = document.getElementById("submitAnswer");
const playQuizBtn = document.getElementById("playQuiz");
const quizStatus = document.getElementById("quizStatus");
const chart = document.getElementById("chart");
const alphabetLetter = document.getElementById("alphabetLetter");
const alphabetMorse = document.getElementById("alphabetMorse");
const alphabetAnswer = document.getElementById("alphabetAnswer");
const alphabetNextBtn = document.getElementById("alphabetNext");
const alphabetCheckBtn = document.getElementById("alphabetCheck");
const alphabetPlayBtn = document.getElementById("alphabetPlay");
const alphabetPlayInputBtn = document.getElementById("alphabetPlayInput");
const alphabetFeedback = document.getElementById("alphabetFeedback");
const quickLetter = document.getElementById("quickLetter");
const quickAnswer = document.getElementById("quickAnswer");
const quickFeedback = document.getElementById("quickFeedback");
const levelNumber = document.getElementById("levelNumber");
const levelType = document.getElementById("levelType");
const levelLabel = document.getElementById("levelLabel");
const levelDisplay = document.getElementById("levelDisplay");
const levelAnswer = document.getElementById("levelAnswer");
const levelStartBtn = document.getElementById("levelStart");
const checkLevelBtn = document.getElementById("checkLevel");
const playLevelBtn = document.getElementById("playLevel");
const playInputBtn = document.getElementById("playInput");
const nextLevelBtn = document.getElementById("nextLevel");
const levelFeedback = document.getElementById("levelFeedback");
const quizButtons = [quizStartBtn, submitAnswerBtn, playQuizBtn];

function playMorseSequence(sequence) {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const unit = 0.14;
  let currentTime = audioContext.currentTime;

  const playTone = (duration) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 750;
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    gain.gain.setValueAtTime(0.0001, currentTime);
    gain.gain.exponentialRampToValueAtTime(0.5, currentTime + 0.002);
    oscillator.start(currentTime);
    currentTime += duration;
    gain.gain.exponentialRampToValueAtTime(0.0001, currentTime - 0.007);
    oscillator.stop(currentTime);
    currentTime += unit;
  };

  sequence.split("").forEach((symbol) => {
    if (symbol === ".") {
      playTone(unit);
    } else if (symbol === "-") {
      playTone(unit * 3);
    } else if (symbol === " ") {
      currentTime += unit * 2;
    }
  });
}

function createChart() {
  Object.entries(morseMap).forEach(([character, code]) => {
    const item = document.createElement("div");
    item.className = "chart-item";
    item.innerHTML = `<strong>${character}</strong><span>${code}</span>`;
    chart.appendChild(item);
  });
}

const alphabetLevels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const messageLevels = [
  "HI",
  "SOS",
  "HELP",
  "EAT",
  "MEET",
  "CODE",
  "MORSE",
  "LEARN",
  "SKY",
  "STAR",
  "FUN",
  "TEAM",
  "FAST",
  "SAFE",
  "GO",
  "YES",
  "NO",
  "OPEN",
  "MAP",
  "STOP",
  "START",
  "RUN",
  "END",
  "SIGN",
  "DASH",
  "DOT",
  "WRITE",
  "READ",
  "PLAY",
  "KEY",
  "NODE",
  "WAVE",
  "HELLO",
  "WORLD",
  "NICE",
  "LOVE",
  "HERO",
  "VOICE",
  "BRAVE",
  "LIGHT",
  "SOUND",
  "TRAIN",
  "LEVEL",
  "SCORE",
  "ROUND",
  "FIRE",
  "SAVE",
  "CALL",
  "ALERT",
  "FALL",
  "FIND",
  "TRACK",
  "FAITH",
  "LUCK",
  "PEACE",
  "ALPHA",
  "BRAVO",
  "CHARLIE",
  "DELTA",
  "ECHO",
  "FOXTROT",
  "GOLF",
  "HOTEL",
  "INDIA",
  "JULIETT",
  "KILO",
  "LIMA",
  "MIKE",
  "NOVEMBER",
  "OSCAR",
  "PAPA",
  "QUEBEC",
  "ROMEO",
  "SIERRA",
  "TANGO",
  "UNIFORM",
  "VICTOR",
  "WHISKEY",
  "XRAY",
  "YANKEE",
  "ZULU",
  "SONG",
  "CAMP",
  "BEACH",
  "BARN",
  "RIVER",
  "FOREST",
  "CLOUD",
  "SHINE",
  "BLAZE",
  "BRIGHT",
  "FROST",
  "QUICK",
  "HAPPY",
  "BRAND",
];

const maxLevels = 100;
const decodeMessageCount = Math.max(0, maxLevels - alphabetLevels.length);
const levels = [
  ...messageLevels
    .slice(0, decodeMessageCount)
    .map((message) => ({
      type: "decode",
      text: message,
      morse: convertTextToMorse(message),
      prompt: "Decode the Morse message into text.",
    })),
];

let currentLevelIndex = 0;
let levelCleared = false;
let currentAlphabetIndex = 0;
const alphabetCompletedSet = new Set();
let alphabetCompleted = false;

function normalizeAnswer(answer) {
  return answer.trim().toUpperCase().replace(/\s+/g, " ");
}

function isMorseText(value) {
  return /^[\.\-\/\s]+$/.test(value.trim());
}

function playTextAsMorse(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return;
  }
  const sequence = isMorseText(trimmed)
    ? trimmed.replace(/\//g, " ")
    : convertTextToMorse(trimmed);
  if (sequence) {
    playMorseSequence(sequence);
  }
}

function updateQuizAvailability() {
  const unlocked = alphabetCompleted;
  quizButtons.forEach((btn) => {
    btn.disabled = !unlocked;
  });
  if (!unlocked) {
    quizStatus.textContent = "Finish the alphabet practice once to unlock quiz practice.";
  }
}

function renderAlphabetLetter() {
  const letter = alphabetLevels[currentAlphabetIndex];
  alphabetLetter.textContent = letter;
  alphabetMorse.textContent = morseMap[letter];
  alphabetAnswer.value = "";
  alphabetFeedback.textContent = `Practice letter ${letter}. The Morse code is shown above.`;
}

function renderQuickLetter() {
  const letter = alphabetLevels[currentAlphabetIndex];
  quickLetter.textContent = letter;
  quickAnswer.value = "";
  quickFeedback.textContent = `Type the Morse code for ${letter}. Press Enter to submit.`;
}

function checkQuickAnswer() {
  const letter = quickLetter.textContent.trim();
  const answer = normalizeAnswer(quickAnswer.value);
  if (!answer) {
    quickFeedback.textContent = "Enter an answer before submitting.";
    return;
  }
  const expected = morseMap[letter];
  if (answer === expected) {
    quickFeedback.textContent = `Correct! ${letter} is ${expected}.`;
    setTimeout(() => {
      currentAlphabetIndex = (currentAlphabetIndex + 1) % alphabetLevels.length;
      renderQuickLetter();
    }, 500);
  } else {
    quickFeedback.textContent = "Not correct yet. Try again.";
  }
}

function checkAlphabetAnswer() {
  const letter = alphabetLevels[currentAlphabetIndex];
  const answer = normalizeAnswer(alphabetAnswer.value);
  if (!answer) {
    alphabetFeedback.textContent = "Enter an answer before checking.";
    return;
  }
  const expected = morseMap[letter];
  if (answer === expected) {
    alphabetMorse.textContent = expected;
    alphabetFeedback.textContent = `Correct! ${letter} is ${expected}.`;
    alphabetCompletedSet.add(letter);
    if (alphabetCompletedSet.size === alphabetLevels.length) {
      alphabetCompleted = true;
      alphabetFeedback.textContent = "Great! You have practiced every alphabet letter. Quizzes are now unlocked.";
      updateQuizAvailability();
    }
    setTimeout(() => nextAlphabetLetter(), 700);
  } else {
    alphabetFeedback.textContent = "Not quite yet. Try again, or press Play Letter to listen.";
  }
}

function nextAlphabetLetter() {
  currentAlphabetIndex = (currentAlphabetIndex + 1) % alphabetLevels.length;
  renderAlphabetLetter();
}

function playAlphabetLetter() {
  const letter = alphabetLevels[currentAlphabetIndex];
  playMorseSequence(morseMap[letter]);
}

function playAlphabetInput() {
  const value = alphabetAnswer.value;
  if (!value.trim()) {
    alphabetFeedback.textContent = "Type an answer first, then press Play Answer.";
    return;
  }
  alphabetFeedback.textContent = "Playing your answer as Morse...";
  playTextAsMorse(value);
}

function renderLevel() {
  const level = levels[currentLevelIndex];
  levelNumber.textContent = `${currentLevelIndex + 1}`;
  levelType.textContent = "Message";
  levelLabel.textContent = "Decode this message";
  levelDisplay.textContent = level.morse;
  levelAnswer.value = "";
  levelFeedback.textContent = level.prompt;
  levelAnswer.placeholder = "Type the decoded letters and spaces";
  levelCleared = false;
  nextLevelBtn.disabled = true;
  updateQuizAvailability();
}

function checkLevelAnswer() {
  const level = levels[currentLevelIndex];
  const answer = normalizeAnswer(levelAnswer.value);
  if (!answer) {
    levelFeedback.textContent = "Enter an answer before checking.";
    return;
  }
  const expected = level.type === "learn" ? level.morse : normalizeAnswer(level.text);
  if (answer === expected) {
    levelFeedback.textContent = `Correct! Level ${currentLevelIndex + 1} cleared. Moving to the next level...`;
    levelCleared = true;
    nextLevelBtn.disabled = false;
    setTimeout(() => {
      goToNextLevel();
    }, 700);
  } else {
    levelFeedback.textContent = "Not quite yet. Try again, or press Play Morse to listen.";
  }
}

function goToNextLevel() {
  if (!levelCleared) {
    levelFeedback.textContent = "Clear the current level before moving on.";
    return;
  }
  if (currentLevelIndex + 1 >= levels.length) {
    levelFeedback.textContent = "You completed all 100 levels! Great work.";
    return;
  }
  currentLevelIndex += 1;
  renderLevel();
}

function playLevelMorse() {
  const level = levels[currentLevelIndex];
  playMorseSequence(level.morse);
}

function playAnswerInput() {
  const value = levelAnswer.value;
  if (!value.trim()) {
    levelFeedback.textContent = "Type an answer first, then press Play Answer.";
    return;
  }
  levelFeedback.textContent = "Playing your answer as Morse...";
  playTextAsMorse(value);
}

function pickRandomKey() {
  const keys = Object.keys(morseMap).filter((key) => key !== " ");
  return keys[Math.floor(Math.random() * keys.length)];
}

let currentQuizCharacter = null;

function startQuiz() {
  currentQuizCharacter = pickRandomKey();
  quizDisplay.textContent = morseMap[currentQuizCharacter];
  quizAnswer.value = "";
  quizStatus.textContent = "Listen or read the code and type the answer.";
}

function submitQuizAnswer() {
  const answer = quizAnswer.value.trim().toUpperCase();
  if (!currentQuizCharacter) {
    quizStatus.textContent = "Press Start Quiz first.";
    return;
  }
  if (!answer) {
    quizStatus.textContent = "Type a guess before submitting.";
    return;
  }
  if (answer === currentQuizCharacter) {
    quizStatus.textContent = `Correct! ${currentQuizCharacter} is right. Press Start Quiz for another.`;
    currentQuizCharacter = null;
  } else {
    quizStatus.textContent = `Not quite. Try again or press Start Quiz to move on.`;
  }
}

function playCurrentQuiz() {
  if (!currentQuizCharacter) {
    quizStatus.textContent = "Start the quiz first to play the Morse code.";
    return;
  }
  playMorseSequence(morseMap[currentQuizCharacter]);
}

quizStartBtn.addEventListener("click", () => {
  startQuiz();
});

submitAnswerBtn.addEventListener("click", submitQuizAnswer);
playQuizBtn.addEventListener("click", playCurrentQuiz);
alphabetNextBtn.addEventListener("click", nextAlphabetLetter);
alphabetCheckBtn.addEventListener("click", checkAlphabetAnswer);
alphabetPlayBtn.addEventListener("click", playAlphabetLetter);
alphabetPlayInputBtn.addEventListener("click", playAlphabetInput);
alphabetAnswer.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    checkAlphabetAnswer();
  }
});
quickAnswer.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    checkQuickAnswer();
  }
});
levelStartBtn.addEventListener("click", renderLevel);
checkLevelBtn.addEventListener("click", checkLevelAnswer);
playLevelBtn.addEventListener("click", playLevelMorse);
playInputBtn.addEventListener("click", playAnswerInput);
nextLevelBtn.addEventListener("click", goToNextLevel);

createChart();
renderAlphabetLetter();
renderQuickLetter();
renderLevel();
