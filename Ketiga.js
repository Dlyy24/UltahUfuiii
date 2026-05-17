function nextPage(){
  window.location.href = "Keempat.html";
}

const yearDisplay = document.getElementById("yearDisplay");
const startBtn = document.getElementById("startBtn");
const countBox = document.getElementById("countBox");
const countdown = document.getElementById("countdown");
const statusText = document.getElementById("statusText");
const surpriseCard = document.getElementById("surpriseCard");
const effects = document.getElementById("effects");

let year = 2006;
let yearLoop;

/* =========================
   YEAR LOOP
========================= */
function startYears(){

  yearDisplay.textContent = year;

  yearLoop = setInterval(()=>{

    year++;

    if(year > 2026){
      year = 2006;
    }

    yearDisplay.textContent = year;

  },600);
}

startYears();

/* =========================
   COUNTDOWN
========================= */
function startCountdown(){

  clearInterval(yearLoop);

  yearDisplay.textContent = "2026";

  startBtn.style.display = "none";

  countBox.classList.remove("hidden");

  let count = 5;

  countdown.textContent = count;

  const timer = setInterval(()=>{

    count--;

    countdown.textContent = count;

    if(count < 0){

      clearInterval(timer);

      countdown.textContent = "🎆";

      statusText.textContent = "SURPRISE!";

      yearDisplay.innerHTML = `
        <div class="marquee">
          Selamat Ulang Tahun Ufuiii 🎉 Selamat Menjadi 20 Tahun 🎂
        </div>
      `;

      /* DUARRR */
      boomEffect();

      /* EMOTE TERBANG */
      launchEffects();

      setTimeout(()=>{
        surpriseCard.classList.remove("hidden");
      },1500);

    }

  },1000);
}

/* =========================
   BOOM EFFECT
========================= */
function boomEffect(){

  /* ICON BOOM */
  const boom =
    document.createElement("div");

  boom.innerHTML = "💥";

  boom.style.position = "fixed";

  boom.style.left = "50%";
  boom.style.top = "50%";

  boom.style.transform =
    "translate(-50%,-50%) scale(0)";

  boom.style.fontSize = "9rem";

  boom.style.zIndex = "10000";

  boom.style.pointerEvents = "none";

  boom.style.animation =
    "boomShow .7s ease-out forwards";

  document.body.appendChild(boom);

  setTimeout(()=>{
    boom.remove();
  },700);

  /* EMOJI MELEDAK */
  const emojis = [
    "🎉","💖","✨","🎂",
    "🎈","🥳","❤️",
    "🌸","💜","20"
  ];

  for(let i=0;i<85;i++){

    const particle =
      document.createElement("div");

    particle.innerHTML =
      emojis[Math.floor(Math.random()*emojis.length)];

    particle.style.position = "fixed";

    particle.style.left = "50%";
    particle.style.top = "50%";

    particle.style.pointerEvents = "none";

    particle.style.zIndex = "9999";

    particle.style.fontSize =
      (Math.random()*35 + 18) + "px";

    const angle =
      Math.random() * 360;

    const distance =
      Math.random() * 500 + 120;

    particle.style.setProperty(
      "--angle",
      angle + "deg"
    );

    particle.style.setProperty(
      "--distance",
      distance + "px"
    );

    particle.classList.add("boom-particle");

    document.body.appendChild(particle);

    setTimeout(()=>{
      particle.remove();
    },1600);

  }

}

/* =========================
   FLOATING EFFECTS
========================= */
function launchEffects(){

  const items = [
    "🎉","🎈","🎂","🥳",
    "💖","✨","20","❤️"
  ];

  const photos = [
    "WhatsApp Image 2026-05-17 at 21.59.59.jpeg",
    "WhatsApp Image 2026-05-17 at 22.00.01.jpeg",
    "WhatsApp Image 2026-05-17 at 22.04.15 (1).jpeg"
  ];

  setInterval(()=>{

    const el =
      document.createElement("div");

    el.classList.add("effect");

    el.style.left =
      Math.random()*100 + "vw";

    el.style.top = "100vh";

    el.style.fontSize =
      (Math.random()*20 + 20) + "px";

    if(Math.random() > 0.6){

      const img =
        document.createElement("img");

      img.src =
        photos[Math.floor(Math.random()*photos.length)];

      el.appendChild(img);

    }else{

      el.innerHTML =
        items[Math.floor(Math.random()*items.length)];

    }

    effects.appendChild(el);

    setTimeout(()=>{
      el.remove();
    },5000);

  },300);
}