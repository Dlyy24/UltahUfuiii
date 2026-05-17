function nextPage(){
  window.location.href = "Ketiga.html";
}

const cards = document.querySelectorAll('.photo-card');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
},{threshold:0.2});
cards.forEach(card=>observer.observe(card));

const fakeBtn = document.getElementById("fakeBtn");
const realBtn = document.getElementById("realBtn");
const hintText = document.getElementById("hintText");

const messages = [
  "yah beneran abis ya 😔",
  "coba pencet lagi deh fuii 😌",
  "serius udahan ini ufui",
  "pasti kata ufui harus lanjut😤",
  "oke deh ubub baik hati ini ngalah ❤️"
];

let clickCount = 0;

fakeBtn.addEventListener("click", ()=>{
  if(clickCount < messages.length){
    hintText.innerText = messages[clickCount];
  }

  // tombol pindah random dikit
  const x = Math.random() * 80 - 40;
  const y = Math.random() * 20 - 10;
  fakeBtn.style.transform = `translate(${x}px, ${y}px)`;

  clickCount++;

  if(clickCount === 5){
    fakeBtn.style.display = "none";
    realBtn.style.display = "inline-block";
  }
});

window.addEventListener("scroll", ()=>{
  cards.forEach(card=>{
    const rect = card.getBoundingClientRect();
    const speed = rect.top * 0.015;

    if(card.classList.contains("show")){
      if(card.classList.contains("left")){
        card.style.transform = `translateY(${speed}px) rotate(-2deg)`;
      } else {
        card.style.transform = `translateY(${speed}px) rotate(2deg)`;
      }
    }
  });
});