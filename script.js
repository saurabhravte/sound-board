const soundboard = document.getElementById("soundboard");

let currentAudio = null;
let currentButton = null;

const toTitleCase = (str) => {
  return str
    .replace(/\.(mp3|m4a)$/, "")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalise each word
    .join(" ");
};

const stopCurrentAudio = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (currentButton) {
    currentButton.textContent =
      currentButton.getAttribute("data-original-text");
  }
};

const generateButtons = (categories) => {
  for (const [category, sounds] of Object.entries(categories)) {
    const categoryHeading = document.createElement("h2");
    categoryHeading.textContent = category;
    soundboard.appendChild(categoryHeading);

    const categoryContainer = document.createElement("div");
    categoryContainer.className = "category-container";
    soundboard.appendChild(categoryContainer);

    sounds.forEach((file) => {
      const button = document.createElement("button");
      button.className = "sound-button";
      button.textContent = toTitleCase(file);
      button.setAttribute("data-sound", file);
      button.setAttribute("data-original-text", button.textContent);
      categoryContainer.appendChild(button);

      button.addEventListener("click", () => {
        const encodedFile = encodeURIComponent(file);
        if (
          currentAudio &&
          currentAudio.src.endsWith(encodedFile) &&
          !currentAudio.paused
        ) {
          stopCurrentAudio();
        } else {
          stopCurrentAudio();
          const audio = new Audio(`sounds/${encodedFile}`);
          currentAudio = audio;
          currentButton = button;
          button.textContent = "⏸️";
          audio.play();

          button.classList.add("flash");
          setTimeout(() => button.classList.remove("flash"), 300);

          audio.addEventListener("ended", () => {
            button.textContent = button.getAttribute("data-original-text");
            currentAudio = null;
            currentButton = null;
          });
        }
      });
    });
  }
};

const categories = {
  " General": [
    "airhorn.mp3",
    "applause.mp3",
    "Badum Tss.mp3",
    "Fail Horn.mp3",
    "Fail Tuba.mp3",
    "Glass breaking.mp3",
    "Goofy car horn.mp3",
    "laugh.mp3",
    "Mouse click.mp3",
    "Munch.mp3",
    "Notification.mp3",
    "Punch.mp3",
    "Record scratch.mp3",
    "Splat.mp3",
    "Suspense.mp3",
    "Whip.mp3",
    "Windows Error.mp3",
    "wrong answer.mp3",
    "Gasp.mp3",
    "Train Whistle.mp3",
    "Unzip.mp3",
  ].sort((a, b) => a.localeCompare(b)),

  " Meme": [
    "Ain't Got Time.mp3",
    "Another one.mp3",
    "Are you sure.mp3",
    "Bruh.mp3",
    "Curb your enthusiasm.mp3",
    "Daaamn.mp3",
    "Deez Nuts.mp3",
    "Dun, Dun, DUUUNNNNN.mp3",
    "ha, gay.mp3",
    "Immeasurable Disappointment.m4a",
    "John Cena.mp3",
    "You a Gay.mp3",
    "OHHHH.m4a",
    "Noice.mp3",
    "sad violin.mp3",
    "snore.mp3",
    "Stop it.m4a",
    "Surprise.mp3",
    "The more you know.m4a",
  ].sort((a, b) => a.localeCompare(b)),

  Gaming: [
    "Achievement Unlocked.mp3",
    "Game Over.mp3",
    "Get Over Here.mp3",
    "Mario Power Up.mp3",
    "Minecraft Injury.m4a",
    "Wasted.mp3",
    "Exclamation.mp3",
  ].sort((a, b) => a.localeCompare(b)),

  " TV & Film": [
    "Batman Transition.mp3",
    "Countdown.mp3",
    "Inception.mp3",
    "Law & Order.mp3",
    "Violin Screech.mp3",
    "Wilhelm scream.mp3",
    "Hasta La Vista Baby.mp3",
    "I’ll Be Back.mp3",
    "NOOOO.mp3",
    "Nein!.mp3",
    "That is numberwang.mp3",
    "You Shall Not Pass.mp3",
  ].sort((a, b) => a.localeCompare(b)),

  "Farts (at your own risk)": [
    "All-Round Fart.mp3",
    "Deeper Fart.mp3",
    "Extended Fart.mp3",
    "Microfart.mp3",
    "Minifart.mp3",
    "Shot Fart.mp3",
    "Wet Fart.mp3",
    "deep fart.mp3",
    "quick fart.mp3",
  ].sort((a, b) => a.localeCompare(b)),

  " Animals": [
    "Crow.mp3",
    "Dog Growl & Bark.mp3",
    "Meow 2.mp3",
    "Meow.mp3",
    "Rooster.mp3",
    "Screaming Goat.mp3",
  ].sort((a, b) => a.localeCompare(b)),
};

generateButtons(categories);

const themeSwitch = document.getElementById("themeSwitch");

themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});
