document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash-screen");
  const main = document.getElementById("main-content");

  setTimeout(() => {
    splash.classList.add("fade-out");

    setTimeout(() => {
      splash.classList.add("hidden");
      main.classList.remove("hidden");
      main.classList.add("fade-in");
      document.body.style.overflow = 'auto';
    }, 1000); 
  }, 3000);
});
