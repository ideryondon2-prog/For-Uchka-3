/* SLIDER */
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentSlide = 0;

function showSlide(i) {
  slides.forEach(s => s.classList.remove("active"));
  slides[i].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 3000);

/* MESSAGES */
const messages = [
  "Хөөрхөн Учкад 💕",
  "Би чамайг хичнээн их сэтгэлээр унасан ч, төөрсөн үед нь, хэцүү зүйл байсан ч хамаагүй би чиний дэргэд үргэлж байна шүү. Намайг сайн ч, муу ч үед хайрласанд, миний бүх хэсгийг хүлээн авч, дутагдлыг минь хүлээн зөвшөөрч, намайг уучилж, өөрийнхөө хамгийн сайн хувилбар болоход минь тусалсанд баярлалаа.",
  "Mmuahh 😚💝"
];

let m = 0;
const msg = document.getElementById("message");
const msgBtn = document.getElementById("msgBtn");

msgBtn.addEventListener("click", () => {
  msg.textContent = messages[m];
  m = (m + 1) % messages.length;
});

/* NOTE SAVE */
const note = document.getElementById("note");
const saveBtn = document.getElementById("saveBtn");

note.value = localStorage.getItem("loveNote") || "";

saveBtn.addEventListener("click", () => {
  localStorage.setItem("loveNote", note.value);
  alert("💖 Хадгалагдлаа");
});
