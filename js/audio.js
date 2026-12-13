const audioPlayer = document.querySelector("audio");
if (audioPlayer.controlsList) {
  audioPlayer.controlsList.add("nodownload", "noplaybackrate");
}
