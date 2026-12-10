
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const next = document.getElementById("next");
const previous = document.getElementById("previous");

let currentSlide = 0;
let sliderTimer;

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);

        const slideVideo = slide.querySelector("video");

        if (slideVideo) {
            if (i === currentSlide) {
                slideVideo.play().catch(() => {});
            } else {
                slideVideo.pause();
                slideVideo.currentTime = 0;
            }
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

function resetTimer() {
    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 4000);
}

next.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    resetTimer();
});

previous.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    resetTimer();
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
        resetTimer();
    });
});

resetTimer();


// VIDEO POPUP

const modal = document.getElementById("videoModal");
const video = document.getElementById("introVideo");

function openVideo() {
    modal.classList.add("show");
    video.currentTime = 0;
    video.play().catch(() => {});
}

function closeVideo() {
    video.pause();
    video.currentTime = 0;
    modal.classList.remove("show");
}

document.getElementById("watchVideo")
    .addEventListener("click", openVideo);

document.getElementById("closeVideo")
    .addEventListener("click", closeVideo);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeVideo();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeVideo();
    }
});
