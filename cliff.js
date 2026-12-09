


document.addEventListener("DOMContentLoaded", function () {


    let currentSlide = 0;


    const track = document.querySelector(".background-track");

    const nextBtn = document.getElementById("nextBtn");

    const prevBtn = document.getElementById("prevBtn");

    const dots = document.querySelectorAll(".dot");

    const totalSlides = 3;


    if (!track || !nextBtn || !prevBtn || dots.length !== totalSlides) {
        console.error("Carousel elements are missing!");
        return;
    }


    function updateSlide() {

        track.style.transform =
            `translateX(-${currentSlide * (100 / totalSlides)}%)`;

   
        dots.forEach(function (dot, index) {

            dot.classList.toggle(
                "active",
                index === currentSlide
            );

        });

    }


    nextBtn.addEventListener("click", function () {

        currentSlide++;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        updateSlide();

        console.log("Next slide:", currentSlide + 1);

    });


    prevBtn.addEventListener("click", function () {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }

        updateSlide();

        console.log("Previous slide:", currentSlide + 1);

    });


    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            currentSlide = index;

            updateSlide();

        });

    });



    updateSlide();

});
