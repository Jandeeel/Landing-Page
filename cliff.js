
// BACKGROUND IMAGE CAROUSEL

document.addEventListener("DOMContentLoaded", function () {

    // CURRENT SLIDE
    let currentSlide = 0;

    // GET ELEMENTS
    const track = document.querySelector(".background-track");

    const nextBtn = document.getElementById("nextBtn");

    const prevBtn = document.getElementById("prevBtn");

    const dots = document.querySelectorAll(".dot");

    const totalSlides = 3;


    // CHECK ELEMENTS
    if (!track || !nextBtn || !prevBtn || dots.length !== totalSlides) {
        console.error("Carousel elements are missing!");
        return;
    }


    // UPDATE IMAGE
    function updateSlide() {

        // MOVE BACKGROUND IMAGE
        track.style.transform =
            `translateX(-${currentSlide * (100 / totalSlides)}%)`;

        // UPDATE ACTIVE DOT
        dots.forEach(function (dot, index) {

            dot.classList.toggle(
                "active",
                index === currentSlide
            );

        });

    }


    // RIGHT ARROW - NEXT IMAGE
    nextBtn.addEventListener("click", function () {

        currentSlide++;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        updateSlide();

        console.log("Next slide:", currentSlide + 1);

    });


    // LEFT ARROW - PREVIOUS IMAGE
    prevBtn.addEventListener("click", function () {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }

        updateSlide();

        console.log("Previous slide:", currentSlide + 1);

    });


    // CLICK NAVIGATION DOTS
    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            currentSlide = index;

            updateSlide();

        });

    });


    // INITIAL IMAGE
    updateSlide();

});
