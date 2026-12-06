const videoFiles = {
  "gojodomain": "Gojo's Domain Expansion from Jujutsu Kaisen.",
  "sandevistan": "Sandevistan effect from Cyberpunk Edgerunners.",
  // "boid": "Boids, a simulation of a school of fish.",
  // "3dui": "Smooth 3D UI.",
  // "bloodsplatter": "Blood Splatter effect that sticks on surfaces."
};

const mastercontainer = document.getElementById("videos");

for (const [name, desc] of Object.entries(videoFiles)) {
  const container = document.createElement("div");
  container.className = "video-card";

  const video = document.createElement("video");
  video.src = `${name}.mp4`;
  video.controls = true;
  video.preload = "metadata";
  container.appendChild(video);

  const caption = document.createElement("p");
  caption.textContent = desc;
  container.appendChild(caption);

  mastercontainer.appendChild(container);
}
