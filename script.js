// script.js

const images = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let currentIndex = 0;



// OPEN LIGHTBOX

images.forEach((img, index)=>{

    img.addEventListener("click", ()=>{

        lightbox.style.display = "flex";

        lightboxImg.src = img.src;

        currentIndex = index;

    });

});



// CLOSE LIGHTBOX

closeBtn.addEventListener("click", ()=>{

    lightbox.style.display = "none";

});



// NEXT IMAGE

nextBtn.addEventListener("click", ()=>{

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    lightboxImg.src = images[currentIndex].src;

});



// PREVIOUS IMAGE

prevBtn.addEventListener("click", ()=>{

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    lightboxImg.src = images[currentIndex].src;

});



// FILTER IMAGES

function filterImages(category){

    const allImages = document.querySelectorAll(".image");

    allImages.forEach((item)=>{

        if(category === "all"){

            item.style.display = "block";

        }

        else{

            if(item.classList.contains(category)){

                item.style.display = "block";

            }

            else{

                item.style.display = "none";

            }
        }

    });

}



/* ACTIVE BUTTON */

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button)=>{

    button.addEventListener("click", ()=>{

        document.querySelector(".active").classList.remove("active");

        button.classList.add("active");

    });

});