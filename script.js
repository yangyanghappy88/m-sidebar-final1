// elements

const portal = document.querySelector(".portal");
const button = document.getElementById("enterBtn");


// open door

button.addEventListener("click", () => {

    portal.classList.add("open");

    button.disabled = true;

});


// close door

document.addEventListener("keydown", (e) => {

    if(e.key !== "Escape") return;


    portal.classList.remove("open");


    button.disabled = false;

});