let favoriler = [];
const kayitli = localStorage.getItem("favoriler");

if (kayitli != null) {
    favoriler = JSON.parse(kayitli);
}

const favAlani = document.getElementById("favoriler-alani");
const bosMesaj = document.getElementById("bos-mesaj");

function ekraniGuncelle() {
    const eskiKartlar = favAlani.querySelectorAll("div");
    for (let i = 0; i < eskiKartlar.length; i++) {
        eskiKartlar[i].remove();
    }

    if (favoriler.length === 0) {
        bosMesaj.style.display = "block";
    } 
    else {
        bosMesaj.style.display = "none";
    }

    const tumKartlar = document.querySelectorAll("section:not(#favoriler-alani) div[data-id]");
    for (let i = 0; i < tumKartlar.length; i++) {
        const kart = tumKartlar[i];
        const id = kart.getAttribute("data-id");
        const kalp = kart.querySelector(".fav-ikon");

        if (favoriler.includes(id)) {
            kalp.src = "fotolar/dolu.jpg";

            const kopya = kart.cloneNode(true);
            kopya.querySelector(".fav-ikon").onclick = function () {
                favoriDegistir(id);
            };
            favAlani.appendChild(kopya);
        } 
        else {
            kalp.src = "fotolar/bos.png";
        }
    }
}

function favoriDegistir(id) {
    const sira = favoriler.indexOf(id);

    if (sira === -1) {
        favoriler.push(id);
    } 
    else {
        favoriler.splice(sira, 1);
    }

    localStorage.setItem("favoriler", JSON.stringify(favoriler));
    ekraniGuncelle();
}

const kalpler = document.querySelectorAll("section:not(#favoriler-alani) .fav-ikon");

for (let i = 0; i < kalpler.length; i++) {
    kalpler[i].onclick = function () {
        const id = this.parentElement.getAttribute("data-id");
        favoriDegistir(id);
    };
}

ekraniGuncelle();