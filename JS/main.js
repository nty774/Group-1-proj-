const video = document.getElementById("myVideo");


// Detect double-tap for mobile
let lastTap = 0;
video.addEventListener("touchend", (e) => {
const currentTime = new Date().getTime();
const tapLength = currentTime - lastTap;


if (tapLength < 300 && tapLength > 0) {
// Double tap detected
if (video.requestFullscreen) {
video.requestFullscreen();
} else if (video.webkitRequestFullscreen) { // Safari
video.webkitRequestFullscreen();
} else if (video.msRequestFullscreen) { // IE11
video.msRequestFullscreen();
}
e.preventDefault();
}
lastTap = currentTime;
});


// Desktop double click
video.addEventListener("dblclick", () => {
if (video.requestFullscreen) {
video.requestFullscreen();
} else if (video.webkitRequestFullscreen) { // Safari
video.webkitRequestFullscreen();
} else if (video.msRequestFullscreen) { // IE11
video.msRequestFullscreen();
}
});
