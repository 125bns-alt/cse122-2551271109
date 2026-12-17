function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();
    const h1 = Math.floor(gio / 10);
    const h2 = gio % 10;

    const m1 = Math.floor(phut / 10);
    const m2 = phut % 10;

    const s1 = Math.floor(giay / 10);
    const s2 = giay % 10;

   
    document.getElementById("h1").src = `images/0${h1}.gif`;
    document.getElementById("h2").src = `images/0${h2}.gif`;

    document.getElementById("m1").src = `images/0${m1}.gif`;
    document.getElementById("m2").src = `images/0${m2}.gif`;

    document.getElementById("s1").src = `images/0${s1}.gif`;
    document.getElementById("s2").src = `images/0${s2}.gif`;


    const colons = document.querySelectorAll(".colon");
    colons.forEach((colon) => {
        colon.style.opacity = giay % 2 === 0 ? "1" : "0.2";
    });


    const loiChaoEl = document.getElementById("loiChao");
    if (gio >= 5 && gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng";
    } else if (gio >= 12 && gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều";
    } else {
        loiChaoEl.textContent = "Chào buổi tối";
    }
}


capNhat();

setInterval(capNhat, 1000);
