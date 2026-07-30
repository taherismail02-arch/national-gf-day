
const btn = document.getElementById("enterBtn");
const music = document.getElementById("music");

btn.addEventListener("click", () => {

    music.play();

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });

});