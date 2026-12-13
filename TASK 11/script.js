
/* =========================
   IMAGE DATA
========================= */

const images = [

    {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
        title: "Mountain Escape",
        category: "NATURE",
        caption: "Explore beautiful landscapes and peaceful mountain views."
    },

    {
        url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200",
        title: "Ocean Dreams",
        category: "OCEAN",
        caption: "Experience the calm and beauty of the endless ocean."
    },

    {
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
        title: "Hidden Paradise",
        category: "LANDSCAPE",
        caption: "A beautiful destination surrounded by nature."
    },

    {
        url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
        title: "Golden Sunrise",
        category: "SUNRISE",
        caption: "A fresh beginning with warm golden sunlight."
    },

    {
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
        title: "Into The Forest",
        category: "WILDLIFE",
        caption: "Discover the peaceful beauty of green forests."
    },

    {
        url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
        title: "Starry Night",
        category: "NIGHT SKY",
        caption: "Look up and enjoy the magic of the night sky."
    }

];


/* =========================
   GET HTML ELEMENTS
========================= */

const galleryImage = document.getElementById("galleryImage");

const imageCounter = document.getElementById("imageCounter");

const imageTitle = document.getElementById("imageTitle");

const imageCategory = document.getElementById("imageCategory");

const imageCaption = document.getElementById("imageCaption");

const dotsContainer = document.getElementById("dotsContainer");

const previousButton = document.getElementById("previousButton");

const nextButton = document.getElementById("nextButton");

const playButton = document.getElementById("playButton");

const playIcon = document.getElementById("playIcon");

const playText = document.getElementById("playText");


/* =========================
   CURRENT IMAGE
========================= */

let currentIndex = 0;

let slideshowInterval = null;


/* =========================
   DISPLAY IMAGE FUNCTION
========================= */

function displayImage() {

    const currentImage = images[currentIndex];

    // Update image
    galleryImage.src = currentImage.url;
    galleryImage.alt = currentImage.title;

    // Update image details
    imageTitle.innerText = currentImage.title;

    imageCategory.innerText = currentImage.category;

    imageCaption.innerText = currentImage.caption;

    // Update image number
    imageCounter.innerText =
        `IMAGE ${currentIndex + 1} OF ${images.length}`;

    // Update navigation dots
    const dots = document.querySelectorAll(".dot");

    dots.forEach(function(dot, index) {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );

    });

}


/* =========================
   CREATE NAVIGATION DOTS
========================= */

function createDots() {

    dotsContainer.innerHTML = "";

    images.forEach(function(image, index) {

        const dot = document.createElement("button");

        dot.classList.add("dot");

        dot.setAttribute(
            "aria-label",
            `Show image ${index + 1}`
        );

        dot.addEventListener("click", function() {

            currentIndex = index;

            displayImage();

            stopSlideshow();

        });

        dotsContainer.appendChild(dot);

    });

}


/* =========================
   NEXT IMAGE
========================= */

function nextImage() {

    currentIndex++;

    // Return to first image after last image
    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    displayImage();

}


/* =========================
   PREVIOUS IMAGE
========================= */

function previousImage() {

    currentIndex--;

    // Return to last image if at first image
    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    displayImage();

}


/* =========================
   START SLIDESHOW
========================= */

function startSlideshow() {

    if (slideshowInterval !== null) {
        return;
    }

    slideshowInterval = setInterval(function() {

        nextImage();

    }, 3000);

    playIcon.innerText = "Ⅱ";

    playText.innerText = "Pause Slideshow";

}


/* =========================
   STOP SLIDESHOW
========================= */

function stopSlideshow() {

    clearInterval(slideshowInterval);

    slideshowInterval = null;

    playIcon.innerText = "▶";

    playText.innerText = "Play Slideshow";

}


/* =========================
   PLAY / PAUSE BUTTON
========================= */

function toggleSlideshow() {

    if (slideshowInterval === null) {

        startSlideshow();

    } else {

        stopSlideshow();

    }

}


/* =========================
   BUTTON EVENTS
========================= */

nextButton.addEventListener("click", function() {

    nextImage();

    stopSlideshow();

});


previousButton.addEventListener("click", function() {

    previousImage();

    stopSlideshow();

});


playButton.addEventListener(
    "click",
    toggleSlideshow
);


/* =========================
   INITIALIZE GALLERY
========================= */

createDots();

displayImage();

