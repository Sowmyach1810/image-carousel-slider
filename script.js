
const slides = document.getElementById("slides");
const slideItems = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const indicators = document.getElementById("indicators");
const carousel = document.querySelector(".carousel");

let currentIndex = 0;
let timer;

// Create slide indicators
slideItems.forEach(function(_, index) {
    const dot = document.createElement("button");
    dot.classList.add("indicator");

    dot.addEventListener("click", function() {
        currentIndex = index;
        updateSlider();
        restartTimer();
    });

    indicators.appendChild(dot);
});

const dots = document.querySelectorAll(".indicator");

// Update slider display
function updateSlider() {
    slides.style.transform =
        `translateX(-${currentIndex * 100}%)`;

    dots.forEach(function(dot, index) {
        dot.classList.toggle(
            "active",
            index === currentIndex
        );
    });
}

// Next slide
function nextSlide() {
    currentIndex = (currentIndex + 1) % slideItems.length;
    updateSlider();
}

// Previous slide
function prevSlide() {
    currentIndex =
        (currentIndex - 1 + slideItems.length) % slideItems.length;
    updateSlider();
}

// Restart automatic rotation
function restartTimer() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 3000);
}

// Button events
nextBtn.addEventListener("click", function() {
    nextSlide();
    restartTimer();
});

prevBtn.addEventListener("click", function() {
    prevSlide();
    restartTimer();
});

// Pause on hover
carousel.addEventListener("mouseenter", function() {
    clearInterval(timer);
});

// Resume when mouse leaves
carousel.addEventListener("mouseleave", function() {
    restartTimer();
});

// Start carousel
updateSlider();
restartTimer();
