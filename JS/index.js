fileInput = document.getElementById("fileInput");
audio = document.getElementById("audio");
play = document.getElementById("play");
progressBar = document.getElementById("progressBar");
volume = document.getElementById("volume");
next = document.getElementById("next");
prev = document.getElementById("prev");

var allFiles = [];
let currentIndex = 0;
// format Time
function formatTime(time) {
  var min = Math.floor(time / 60);
  var sec = Math.floor(time % 60);
  if (sec < 10) sec = "0" + sec;
  return `${min}:${sec}`;
}
// progress volum
volume.addEventListener("input", function () {
  audio.volume = volume.value;
});
// progress Input
audio.addEventListener("timeupdate", function () {
  progressBar.value = (audio.currentTime / audio.duration) * 100;
  document.getElementById("currentTime").innerHTML = formatTime(
    audio.currentTime
  );
});
progressBar.addEventListener("input", function () {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

// Uploading file
fileInput.addEventListener("change", function (e) {
  file = e.target.files;
  box = "";
  for (let i = 0; i < file.length; i++) {
    allFiles.push(file[i]);
  }
  for (let i = 0; i < allFiles.length; i++) {
    box += `
       <li>
        <h5>Name:${allFiles[i].name.slice(0, 25)}</h5>
       </li>
    
    `;
  }
  document.getElementById("playlist").innerHTML = box;
  if (!file) return;
  const currentFile = URL.createObjectURL(allFiles[currentIndex]);
  audio.src = currentFile;
  audio.addEventListener("loadedmetadata", function () {
    playAudioFn();
    document.getElementById("songTitle").innerHTML = allFiles[
      currentIndex
    ].name.slice(0, 30);
    document.getElementById("duration").innerHTML = formatTime(audio.duration);
    document.getElementById("currentTime").innerHTML = formatTime(
      audio.currentTime
    );
  });
});
audio.addEventListener("ended", function () {
  currentIndex++;
  if (currentIndex < allFiles.length) {
    playNextSong();
  } else {
    play.innerHTML = "▶️";
  }
});
function playNextSong() {
  currentIndex++;
  if (currentIndex >= allFiles.length) currentIndex = 0;
  const currentFile = URL.createObjectURL(allFiles[currentIndex]);
  audio.src = currentFile;
  playAudioFn();
}
function playPrevSong() {
  currentIndex--;
  if (currentIndex < 0) currentIndex = allFiles.length;
  const currentFile = URL.createObjectURL(allFiles[currentIndex]);
  audio.src = currentFile;
  playAudioFn();
}
// next song
next.addEventListener("click", playNextSong);
// prev song
prev.addEventListener("click", playPrevSong);
// play audio
function playAudioFn() {
  audio.play();
  play.innerHTML = "⏸️";
}
// close audio
function closeAudioFn() {
  audio.pause();
  play.innerHTML = " ▶️";
}

play.addEventListener("click", function () {
  if (audio.paused) {
    playAudioFn();
  } else {
    closeAudioFn();
  }
});
