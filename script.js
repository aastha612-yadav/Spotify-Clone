console.log("Welcome to Spotify");

// Initialize the variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
  { songName: "RABBA JANDA", filePath: "songs/1.mp3", coverPath: "covers/cover.jpg.jpeg" },
  { songName: "EK DIN AAP", filePath: "songs/2.mp3", coverPath: "covers/cover2.jpg.jpeg" },
  { songName: "LAG JAA GALE", filePath: "songs/3.mp3", coverPath: "covers/cover3.jpg.jpeg" },
  { songName: "HUM TUM", filePath: "songs/4.mp3", coverPath: "covers/cover4.jpg.jpeg" },
  { songName: "MAI AGAR KAHOON", filePath: "songs/5.mp3", coverPath: "covers/cover5.jpg.jpeg" },
  { songName: "BAWARAA", filePath: "songs/6.mp3", coverPath: "covers/cover6.jpg.jpeg" },
  { songName: "JEENA JEENA", filePath: "songs/7.mp3", coverPath: "covers/cover7.jpg.jpeg" },
  { songName: "BAKHUDA TMHI HO", filePath: "songs/8.mp3", coverPath: "covers/cover8.jpg.jpeg" },
  { songName: "BAARISHEIN", filePath: "songs/9.mp3", coverPath: "covers/cover9.jpg.jpeg" },
  { songName: "BADE ACHE LAGTE HAI", filePath: "songs/10.mp3", coverPath: "covers/cover10.jpg.jpeg" },
  


];

// Set initial song items (image and name)
songItems.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Handle master play/pause button
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
    }
});

// Update progress bar as song plays
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

// Seek functionality
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

// Utility: Reset all play buttons
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
    masterPlay.classList.add('fa-circle-play');
    masterPlay.classList.remove('fa-circle-pause');
};

// Handle individual song play click
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element, i) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();  // Reset all icons
        songIndex = i;

        // Pause previous song (important!)
        audioElement.pause();

        // Set new source
        audioElement.src = songs[songIndex].filePath;

        // Reset currentTime to 0
        audioElement.currentTime = 0;

        // Update UI
        masterSongName.innerText = songs[songIndex].songName;
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');

        // Play the song
        audioElement.play();

        // Change master button
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    });
});

// Next button
document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
});

// Previous button
document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
});
