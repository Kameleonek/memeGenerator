const chosenPicture = document.querySelector("#select-picture");
const canvas = document.querySelector("#meme");
const textTop = document.querySelector("#text-top");
const textBottom = document.querySelector("#text-bottom");
const generateButton = document.querySelector("#generate-button");
const downloadButton = document.querySelector("#download-button");
const menuToggle = document.querySelector("#menu-toggle");
const sidebar = document.querySelector("#sidebar");

let picture;
generateButton.style.display = "none";
downloadButton.style.display = "none";

// Menu toggle dla mobilnych
menuToggle.addEventListener("click", function() {
    sidebar.classList.toggle("active");
});

// Zamknij menu przy kliknięciu na link
document.querySelectorAll("#panel button, #panel label").forEach(element => {
    element.addEventListener("click", function() {
        if (window.innerWidth <= 768) {
            sidebar.classList.remove("active");
        }
    });
});
function updateMeme(canvas, picture, textTop, textBottom)
{
    const ctx = canvas.getContext("2d");
    const width = picture.width;
    const height = picture.height;
    const fontSize = Math.floor(width / 20);
    const offsetY = fontSize + 20;
    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(picture, 0, 0);
    ctx.strokeStyle = "black";
    ctx.lineWidth = Math.floor(fontSize / 4);
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.lineJoin = "round";
    ctx.font = `${fontSize}px Lato`;
    ctx.textBaseline = "top";
    ctx.strokeText(textTop, width / 2, offsetY);
    ctx.fillText(textTop, width / 2, offsetY);
    ctx.strokeText(textBottom, width / 2, height - offsetY);
    ctx.fillText(textBottom, width / 2, height - offsetY);

}

chosenPicture.addEventListener("change", function(e)
{
    const pictureURL = URL.createObjectURL(e.target.files[0]);
    picture = new Image();
    picture.src = pictureURL;
    picture.addEventListener("load", function()
    {
        console.log("Obrazek został załadowany");
        updateMeme(canvas, picture, textTop.value, textBottom.value);
        generateButton.style.display = "block";
        downloadButton.style.display = "block";
    });
});

generateButton.addEventListener("click", function() {
    if (picture) {
        updateMeme(canvas, picture, textTop.value, textBottom.value);
    }
});

textTop.addEventListener("input", function() {
    if (picture) {
        updateMeme(canvas, picture, textTop.value, textBottom.value);
    }
});

textBottom.addEventListener("input", function() {
    if (picture) {
        updateMeme(canvas, picture, textTop.value, textBottom.value);
    }
});

downloadButton.addEventListener("click", function() {
    const dataURl = canvas.toDataURL("image/png")
    const a = document.createElement("a");
    a.download = "meme.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
});