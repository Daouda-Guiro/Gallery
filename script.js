const toggleBtn =
document.getElementById("themeToggle");

const body =
document.body;

toggleBtn.addEventListener("click", () => {

    body.classList.toggle("dark");

    toggleBtn.textContent =
    body.classList.contains("dark")
    ? "☀️"
    : "🌙";

});

const galleries = {

    produit1: [
        "IMAGE/moto.jpg",
        "IMAGE/moto.jpg",
        "images/produit1/3.jpg",
        "images/produit1/4.jpg",
        "images/produit1/5.jpg",
        "images/produit1/6.jpg"
    ],

    produit2: [
        "images/produit2/1.jpg",
        "images/produit2/2.jpg",
        "images/produit2/3.jpg",
        "images/produit2/4.jpg",
        "images/produit2/5.jpg",
        "images/produit2/6.jpg"
    ],

    produit3: [
        "images/produit3/1.jpg",
        "images/produit3/2.jpg",
        "images/produit3/3.jpg",
        "images/produit3/4.jpg",
        "images/produit3/5.jpg",
        "images/produit3/6.jpg"
    ],

    produit4: [
        "IMAGE/VOITURE2/voiture22.png",
        "images/produit4/2.jpg",
        "images/produit4/3.jpg",
        "images/produit4/4.jpg",
        "images/produit4/5.jpg",
        "images/produit4/6.jpg"
    ]
};

const cards =
document.querySelectorAll(".product-card");

const lightbox =
document.getElementById("lightbox");

const galleryContainer =
document.getElementById("galleryContainer");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const galleryName =
        card.dataset.gallery;

        galleryContainer.innerHTML = "";

        galleries[galleryName]
        .forEach(img => {

            const image =
            document.createElement("img");

            image.src = img;

            galleryContainer
            .appendChild(image);

        });

        lightbox.style.display =
        "block";

    });

});

document
.getElementById("closeBtn")
.addEventListener("click", () => {

    lightbox.style.display =
    "none";

});

const moreArticlesBtn =
document.getElementById("moreArticlesBtn");

const thankYouMessage =
document.getElementById("thankYouMessage");

moreArticlesBtn.addEventListener("click", () => {

    thankYouMessage.style.display = "flex";

    setTimeout(() => {

        thankYouMessage.style.display = "none";

    }, 2500);

});