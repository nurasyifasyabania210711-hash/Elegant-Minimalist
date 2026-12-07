// BUKA UNDANGAN
function openInvitation() {
    document.querySelector(".cover").style.display = "none";

    const invitation = document.getElementById("invitation");
    invitation.style.display = "block";

    window.scrollTo(0, 0);
}

// HITUNG MUNDUR
const weddingDate = new Date("2027-02-20T09:00:00+08:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.getElementById("timer").innerHTML = "Acara sedang berlangsung!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("timer").innerHTML =
        days + " Hari " +
        hours + " Jam " +
        minutes + " Menit " +
        seconds + " Detik";
}

setInterval(updateCountdown, 1000);
updateCountdown();
// KEMBALI KE COVER
function backToCover() {
    document.getElementById("invitation").style.display = "none";

    const cover = document.querySelector(".cover");
    cover.style.display = "flex";

    window.scrollTo(0, 0);
}