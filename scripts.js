const songs = [
  {
    title: "Burn",
    artist: "Unknown Artist",
    src: "songs/burn.mp3"
  },
  {
    title: "Bollywood",
    artist: "Unknown Artist",
    src: "songs/bollywood.mp3"
  },
  {
    title: "Tantalizing Youth",
    artist: "Unknown Artist",
    src: "songs/tantalizing_youth.mp3"
  },
  {
    title: "Things We Cant Ignore",
    artist: "Unknown Artist",
    src: "songs/things_we_cant_ignore.mp3"
  }
];

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volume");
const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

// Load the first song
loadSong(songs[songIndex]);

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

// Play song
function playSong() {
  isPlaying = true;
  playBtn.textContent = "⏸️";
  audio.play();
}

// Pause song
function pauseSong() {
  isPlaying = false;
  playBtn.textContent = "▶️";
  audio.pause();
}

// Toggle play/pause
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// Next song
nextBtn.addEventListener("click", nextSong);
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Previous song
prevBtn.addEventListener("click", prevSong);
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Update progress bar
audio.addEventListener("timeupdate", updateProgress);
function updateProgress(e) {
  if (isPlaying) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // Update time
    currentTimeEl.textContent = formatTime(currentTime);
    if (duration) durationEl.textContent = formatTime(duration);
  }
}

// Format time
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

// Seek song
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// Volume control
volumeControl.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});

// Click playlist item
playlist.querySelectorAll(".song").forEach((item, index) => {
  item.addEventListener("click", () => {
    songIndex = index;
    loadSong(songs[songIndex]);
    playSong();
  });
});
