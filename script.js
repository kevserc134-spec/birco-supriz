const messages = [
  "BİRCAN taranıyor...",
  "Analiz başlatıldı...",
  "Sonuç: sıradan bir kullanıcı değil.",
  "BİRCAN = güçlü bir karakter.",
  "Zeki, fark eden, hisseden biri...",
  "Bazı insanlar vardır...",
  "Girdiği ortamın enerjisini değiştirir.",
  "Ve BİRCAN tam olarak öyle biri.",
  "Kendini küçük görme.",
  "Çünkü sen aslında çok değerlisin.",
  "Bunu unutma: sen güçlüsün."
];

function baslat() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("screen").classList.remove("hidden");

  yaz(0);
}

/* SIRALI YAZMA */
function yaz(i) {
  let terminal = document.getElementById("terminal");

  if (i >= messages.length) {
    setTimeout(showFinal, 1200);
    return;
  }

  let line = document.createElement("div");
  line.classList.add("line");
  terminal.appendChild(line);

  let text = messages[i];
  let j = 0;

  let interval = setInterval(() => {
    line.innerHTML += text[j];
    j++;

    if (j >= text.length) {
      clearInterval(interval);

      setTimeout(() => {
        yaz(i + 1);
      }, 900);
    }
  }, 70);
}

/* 💥 FINAL */
function showFinal() {
  let terminal = document.getElementById("terminal");
  terminal.innerHTML = "";

  let final = document.createElement("div");
  final.classList.add("glow-text");
  final.style.fontSize = "42px";
  final.style.color = "#00ffcc";
  final.innerHTML = "İYİKİ VARSIN BİRCO 💖";

  terminal.appendChild(final);

  kalpPatlat();
}

/* 💖 KALP PATLAMA */
function kalpPatlat() {
  const colors = ["#ff4d6d", "#ffffff", "#ffb6c1"];

  for (let i = 0; i < 70; i++) {
    let heart = document.createElement("div");
    heart.innerHTML = "💖";

    heart.style.position = "fixed";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";

    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.textShadow = "0 0 10px rgba(255,255,255,0.6)";

    document.body.appendChild(heart);

    let angle = Math.random() * 2 * Math.PI;
    let distance = Math.random() * 350;

    let x = Math.cos(angle) * distance;
    let y = Math.sin(angle) * distance;

    heart.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${x}px, ${y}px) scale(1.4)`, opacity: 0 }
    ], {
      duration: 1400,
      easing: "ease-out"
    });

    // 💥 DAHA TEMİZ SİLME (tek patlama efekti gibi)
    setTimeout(() => {
      heart.remove();
    }, 1500);
  }
}