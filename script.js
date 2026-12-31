const muka = document.getElementById("muka");
const judul = document.getElementById("judul");
const pesan = document.getElementById("pesan");
const ya = document.getElementById("ya");
const tidak = document.getElementById("tidak");

const alasan = [
  "Eits, tombolnya malu 🙈",
  "Yakin? Aku udah dandan lho",
  "Aku traktir bakso deh 🍜",
  "Plus es teh manis!"
];
let hitung = 0;

function kabur(e) {
  e.preventDefault();
  const x = Math.random() * 160 - 80;
  const y = Math.random() * 100 - 30;
  tidak.style.transform = `translate(${x}px, ${y}px)`;
  pesan.textContent = alasan[hitung % alasan.length];
  muka.textContent = "😭";
  hitung++;
}
tidak.addEventListener("mouseenter", kabur);
tidak.addEventListener("click", kabur);

ya.addEventListener("click", function () {
  muka.textContent = "🥰";
  judul.textContent = "Happy New Year 2027! 🎉";
  pesan.textContent = "Resmi ya! Resolusiku: bikin kamu ketawa tiap hari. Aku sayang kamu 💖";
  ya.style.display = "none";
  tidak.style.display = "none";

  for (let i = 0; i < 40; i++) {
    const hati = document.createElement("div");
    hati.className = "hati";
    hati.textContent = ["💖", "✨", "🎆", "💕"][i % 4];
    hati.style.left = Math.random() * 100 + "vw";
    hati.style.animationDelay = Math.random() * 2 + "s";
    document.body.appendChild(hati);
  }
});