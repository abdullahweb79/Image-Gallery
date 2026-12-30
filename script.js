const modal = document.getElementById("myModal");
let slideIndex = 1;

function openModal() {
  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}

function plusSlides(amount) {
  showSlides(slideIndex + amount);
}

function currentSlide(number) {
  showSlides(number);
}

function showSlides(number) {
  const slides = document.getElementsByClassName("mySlides");
  if (!slides.length) return;
  slideIndex = ((number - 1 + slides.length) % slides.length) + 1;
  Array.from(slides).forEach((slide, index) => {
    slide.style.display = index === slideIndex - 1 ? "block" : "none";
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
  if (modal.style.display === "block" && event.key === "ArrowRight") plusSlides(1);
  if (modal.style.display === "block" && event.key === "ArrowLeft") plusSlides(-1);
});

showSlides(slideIndex);
