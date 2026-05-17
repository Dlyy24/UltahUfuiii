function startPage(){
  document.body.style.opacity = "0";
  document.body.style.transition = "1s";
  setTimeout(()=>{
    window.location.href = "Kedua.html";
  },1000);
}

const container = document.getElementById("floatingContainer");

function createFloating(){
  const item = document.createElement("div");

  const icons = ["❤️","💖","💕","🎈"];
  item.innerHTML = icons[Math.floor(Math.random()*icons.length)];

  item.classList.add("float-item");
  item.style.left = Math.random() * 100 + "vw";
  item.style.fontSize = (Math.random()*20 + 20) + "px";
  item.style.animationDuration = (Math.random()*5 + 6) + "s";

  container.appendChild(item);

  setTimeout(()=>{
    item.remove();
  },10000);
}

setInterval(createFloating, 700);