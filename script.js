const videoFiles = [
  "gojodomain",
  // "sandevistan",
  // "boid",
  // "bloodsplatter",
  // "3dui"
];

const container = document.getElementById("videos");

for (const name of videoFiles) {
  const video = document.createElement("video");
  video.src = `${name}.mp4`;
  video.controls = true;
  video.preload = "metadata";
  container.appendChild(video);
}
