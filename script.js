let index = 0;

function showSlide(n) {
    const slides = document.querySelector('.slides');
    const totalSlides = slides.children.length;

    if (n >= totalSlides) {
        index = 0;
    } else if (n < 0) {
        index = totalSlides - 1;
    }

    slides.style.transform = `translateX(${-index * 100}%)`;
}

function nextSlide() {
    index++;
    showSlide(index);
}

function prevSlide() {
    index--;
    showSlide(index);
}

// Auto Slide Every 5 Seconds
setInterval(() => {
    nextSlide();
}, 5000);