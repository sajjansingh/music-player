const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const playlistEl = document.getElementById("playlist");
const themeBtn = document.getElementById("theme-toggle");

const searchBox = document.getElementById("search");
const addSongBtn = document.getElementById("add-song");
const newTitle = document.getElementById("new-song-title");
const newArtist = document.getElementById("new-song-artist");
const newSrc = document.getElementById("new-song-src");

let playlist = [
  { title: "Song One", artist: "Artist A", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Song Two", artist: "Artist B", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Song Three", artist: "Artist C", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let currentIndex = parseInt(localStorage.getItem("lastIndex")) || 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

function loadPlaylist(filter = "") {
  playlistEl.innerHTML = "";
  playlist.forEach((song, index) => {
    if (!song.title.toLowerCase().includes(filter.toLowerCase()) &&
        !song.artist.toLowerCase().includes(filter.toLowerCase())) return;

    const item = document.createElement("div");
    item.classList.add("playlist-item");
    if (index === currentIndex) item.classList.add("active");
    item.textContent = `${song.title} - ${song.artist}`;

    item.addEventListener("click", () => {
      currentIndex = index;
      loadSong();
      playSong();
    });
    playlistEl.appendChild(item);
  });
}

function loadSong() {
  const song = playlist[currentIndex];
  audio.src = song.src;
  songTitle.textContent = song.title;
  songArtist.textContent = song.artist;
  updateActivePlaylistItem();
  localStorage.setItem("lastIndex", currentIndex);
  localStorage.setItem("playlist", JSON.stringify(playlist));
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶️";
}

function prevSong() {
  currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
  loadSong();
  playSong();
}

function nextSong() {
  if (isShuffle) {
    currentIndex = Math.floor(Math.random() * playlist.length);
  } else {
    currentIndex = (currentIndex + 1) % playlist.length;
  }
  loadSong();
  playSong();
}

function updateProgress() {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
}

function setProgress() {
  audio.currentTime = (progress.value / 100) * audio.duration;
}

function setVolume() {
  audio.volume = volume.value;
}

function updateActivePlaylistItem() {
  const items = document.querySelectorAll(".playlist-item");
  items.forEach((item, index) => {
    item.classList.toggle("active", index === currentIndex);
  });
}

// Event listeners
playBtn.addEventListener("click", () => { isPlaying ? pauseSong() : playSong(); });
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.background = isShuffle ? "#ddd" : "#fff";
});

repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.style.background = isRepeat ? "#ddd" : "#fff";
});

audio.addEventListener("timeupdate", updateProgress);
progress.addEventListener("input", setProgress);
volume.addEventListener("input", setVolume);
audio.addEventListener("ended", () => { if (isRepeat) playSong(); else nextSong(); });

// Dark/light theme
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// Search
searchBox.addEventListener("input", () => {
  loadPlaylist(searchBox.value);
});

// Add new song
addSongBtn.addEventListener("click", () => {
  if (!newTitle.value || !newArtist.value || !newSrc.value) return alert("Fill all fields!");
  playlist.push({ title: newTitle.value, artist: newArtist.value, src: newSrc.value });
  newTitle.value = newArtist.value = newSrc.value = "";
  loadPlaylist();
  localStorage.setItem("playlist", JSON.stringify(playlist));
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") { e.preventDefault(); isPlaying ? pauseSong() : playSong(); }
  if (e.code === "ArrowLeft") prevSong();
  if (e.code === "ArrowRight") nextSong();
});

// Initialize
loadPlaylist();
loadSong();
