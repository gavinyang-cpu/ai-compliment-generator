const compliments = [
  "Your code is poetry 🎵",
  "You have the intuition of a wizard 🧙",
  "Your Git commits tell a beautiful story ✨",
  "Debugging? More like debug-licious! 🍳",
  "Your variable names are pure art 🎨",
  "Stack Overflow fears your questions 💪",
  "Your PRs are blessings to review 🌟",
  "You turn caffeine into working software ☕→💻",
  "Your TypeScript types never lie 🤝",
  "Code review comments on your PRs are haikus 📝",
  "The compiler winks at your code 😏",
  "Your TODO comments are actually done 📌",
  "Your code runs on the first try? Magic! ✨",
  "Your error messages are helpful haikus 🎋",
  "Merge conflicts fear your git-fu 🥋",
  "Your code comments are bedtime stories 🌙",
  "Your keyboard shortcuts are 300 APM ⚡",
  "Your console.logs are actually useful 🪵",
  "Your stack traces lead to treasure 🗺️",
  "Your code self-documents like a diary 📔",
];

const funnyPhrases = [
  "Loading compliments from the cloud... ☁️",
  "Polishing myAI neural network... ✨",
  "Consulting the compliment oracle... 🔮",
  "Summoning praise from the code gods... 🙏",
  "Calibrating flattery algorithms... ⚙️",
];

export function getRandomCompliment(): string {
  return compliments[Math.floor(Math.random() * compliments.length)];
}

export function getRandomLoadingPhrase(): string {
  return funnyPhrases[Math.floor(Math.random() * funnyPhrases.length)];
}
