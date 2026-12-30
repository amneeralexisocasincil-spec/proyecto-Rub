document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // ELEMENTOS
    // ==========================

    const intro = document.getElementById("intro");
    const story = document.getElementById("story");
    const letter = document.getElementById("letter");
    const final = document.getElementById("final");

    const music = document.getElementById("music");
    const musicButton = document.getElementById("musicButton");
    const musicIcon = document.getElementById("musicIcon");
    const musicText = document.getElementById("musicText");

    // ==========================
    // CAMBIO DE PANTALLAS
    // ==========================

    function showScreen(screen) {

        document.querySelectorAll(".screen").forEach(item => {
            item.classList.remove("active");
        });

        screen.classList.add("active");

        if (screen === letter) {
            letter.scrollTop = 0;
        }

    }

    // ==========================
    // BOTONES
    // ==========================

    document.getElementById("startButton")
        .addEventListener("click", () => {

            showScreen(story);

            if (music.paused) {
                playMusic();
            }

        });

    document.getElementById("letterButton")
        .addEventListener("click", () => {

            showScreen(letter);

        });

    document.getElementById("finalButton")
        .addEventListener("click", () => {

            showScreen(final);

        });

    document.getElementById("restartButton")
        .addEventListener("click", () => {

            showScreen(intro);

        });

    // ==========================
    // MÚSICA
    // ==========================

    async function playMusic() {

        try {

            await music.play();

            musicButton.classList.add("playing");
            musicIcon.textContent = "♫";
            musicText.textContent = "SONANDO";

        } catch (error) {

            musicButton.classList.remove("playing");
            musicIcon.textContent = "♫";
            musicText.textContent = "REINTENTAR";

        }

    }

    function pauseMusic() {

        music.pause();

        musicButton.classList.remove("playing");
        musicIcon.textContent = "♫";
        musicText.textContent = "MÚSICA";

    }

    musicButton.addEventListener("click", () => {

        if (music.paused) {
            playMusic();
        } else {
            pauseMusic();
        }

    });

    // ==========================
    // PARTÍCULAS DORADAS
    // ==========================

    const particleContainer = document.getElementById("particles");

    function createParticle() {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (Math.random() * 8 + 7) + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        const size = Math.random() * 3 + 2;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particleContainer.appendChild(particle);

        particle.addEventListener("animationend", () => {
            particle.remove();
        });

    }

    for (let i = 0; i < 35; i++) {
        createParticle();
    }

    setInterval(() => {
        createParticle();
    }, 650);

});