window.addEventListener("load", () => {

    const intro = document.getElementById("intro");
    const content = document.getElementById("content");

    setTimeout(() => {

        intro.classList.add("hide");
        content.classList.add("show");

        // BACKGROUND ACTIVE
        document.body.classList.add("bg-active");

    }, 2000);
});

/* =========================
   GALLERY
========================= */

const gallery = [
    "images/model1.png",
    "images/model2.png",
    "images/model3.png",
    "images/model4.png",
    "images/model5.png",
    "images/model6.png",
    "images/model7.png",
    "images/model8.png",
    "images/model9.png",
    "images/model10.png",
    "images/model11.png",
    "images/model12.png",
    "images/model13.png"
];

const cards = [
    document.getElementById("card1"),
    document.getElementById("card2"),
    document.getElementById("card3"),
    document.getElementById("card4"),
    document.getElementById("card5")
];

let current = 0;

function updateGallery(){

    cards.forEach((card, i) => {

        card.classList.add("hide");

        setTimeout(() => {

            card.src = gallery[(current + i) % gallery.length];
            card.classList.remove("hide");

        }, i * 120);

    });

    current += 5;

    if(current >= gallery.length){
        current = 0;
    }
}

setInterval(updateGallery, 3500);