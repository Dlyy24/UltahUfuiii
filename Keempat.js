const pages = [
`Hayoooii Ufuii Sayanggg,

selamat ulang tahun yaa ❤️

hari ini kamu genap 20 tahun.
aku cuma mau bilang,
terima kasih karena sudah hadir di dunia ini,
dan mau menjadi orang yang hadir di hidup aku`,

`Mungkin aku ga selalu bisa
ngasih sesuatu yang besar.

Tetapi aku pengen kamu tahu,
kehadiran kamu itu berarti banget
buat aku setiap hari.

Kehadiran kamu yang bikin aku semangat
bikin aku selalu merasa dimiliki`,

`semoga di umur yang baru ini,
semua hal baik datang ke kamu ya ufui sayang kuu.

semoga kamu selalu sehat,
bahagia, dan dikelilingi
orang-orang yang sayang sama kamu.`, 

`dan semoga...
di semua cerita panjang kamu nanti,

aku masih boleh jadi
bagian-bagian kecil di dalamnya ❤️`,

`once again ufuiii,

🎂happy 20th birthday 🎂

this little website
is just for you ufuii my loveee❤️❤️❤️❤️`
];

const photos = [
"WhatsApp Image 2026-05-17 at 22.04.19.jpeg",
"WhatsApp Image 2026-05-17 at 22.04.18.jpeg",
"WhatsApp Image 2026-05-17 at 22.04.17.jpeg",
"WhatsApp Image 2026-05-17 at 22.00.00 (2).jpeg",
"WhatsApp Image 2026-05-17 at 22.04.15.jpeg"
];

let currentPage = 0;

const letterText = document.getElementById("letterText");
const miniPhoto = document.querySelector(".mini-photo");
const content = document.getElementById("pageContent");

/* =========================
   RENDER PAGE
========================= */
function renderPage(){

  if(!letterText || !miniPhoto || !content) return;

  content.style.opacity = "0";
  content.style.transform = "translateX(10px)";

  setTimeout(() => {

    typeWriter(pages[currentPage]);
    miniPhoto.src = photos[currentPage];

    content.style.opacity = "1";
    content.style.transform = "translateX(0)";

  }, 150);
}

/* =========================
   NEXT
========================= */
function nextPage(){
  if(currentPage < pages.length - 1){
    currentPage++;
    renderPage();
  }
}

/* =========================
   PREV
========================= */
function prevPage(){
  if(currentPage > 0){
    currentPage--;
    renderPage();
  }
}

/* =========================
   PRELOAD IMAGE
========================= */
function preloadImages(){
  photos.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

/* START */
preloadImages();
renderPage();

function typeWriter(text){

  letterText.innerHTML = "";

  let i = 0;

  const speed = 25;

  function typing(){

    if(i < text.length){

      letterText.innerHTML += text.charAt(i);

      i++;

      setTimeout(typing, speed);
    }

  }

  typing();
}