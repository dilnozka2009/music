const songs = [
  {
    title: "Odamblar nima deydi",
    artist: "Konsta",
    src: "audio/song1.mp3",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-PHcjmh0X5uYN4K5oTz-VltiOekZ-OvVrZw&s" // надежная обложка
  },
  {
    title: "Let Me Down Slowly",
    artist: "Alec Benjamin",
    src: "audio/song2.mp3",
    cover: "https://cdn-images.dzcdn.net/images/cover/409124d99e2e9358b14afd616beb6a56/1900x1900-000000-80-0-0.jpg" // надежная обложка
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    src: "audio/song3.mp3",
    cover: "https://upload.wikimedia.org/wikipedia/en/4/45/Divide_cover.png"
  }
];


const audio = document.getElementById('audioPlayer');
const songSelect = document.getElementById('songSelect');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const currentTitle = document.getElementById('currentTitle');
const currentArtist = document.getElementById('currentArtist');
const albumArt = document.getElementById('albumArt');

// Заполнение <select>
songs.forEach((song, index) => {
  const option = document.createElement('option');
  option.value = index;
  option.textContent = `${song.title} - ${song.artist}`;
  songSelect.appendChild(option);
});

// Обновление информации о песне
function updateSongInfo(index) {
  const song = songs[index];
  currentTitle.textContent = song.title;
  currentArtist.textContent = song.artist;
  albumArt.style.backgroundImage = `url('${song.cover}')`;
}

// Обработка выбора песни
songSelect.addEventListener('change', (e) => {
  const selectedIndex = e.target.value;
  audio.src = songs[selectedIndex].src;
  updateSongInfo(selectedIndex);
  audio.play();
});

// Кнопки Play и Pause
playBtn.addEventListener('click', () => {
  audio.play();
});

pauseBtn.addEventListener('click', () => {
  audio.pause();
});

// Инициализация первой песни
audio.src = songs[0].src;
updateSongInfo(0);
