let toggle = document.getElementById("toggle");
let sky = document.getElementById("sky");
let starsContainer = document.getElementById("stars");

/* Create stars only once */
if (starsContainer.children.length === 0) {
    for (let i = 0; i < 100; i++) {
        let star = document.createElement("div");
        star.classList.add("star");

        star.style.top = Math.random() * 100 + "%";
        star.style.left = Math.random() * 100 + "%";

        starsContainer.appendChild(star);
    }
}

/* Toggle fix */
toggle.addEventListener("click", function () {
    sky.classList.toggle("night");
});