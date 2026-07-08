const subscribeBtn = document.querySelector(".subscribe-btn");
const phoneOverlay = document.querySelector(".phone-overlay");
const cancelBtn = document.querySelector(".cancel-btn");

subscribeBtn.onclick = () => phoneOverlay.style.display = "flex";
cancelBtn.onclick = () => phoneOverlay.style.display = "none";