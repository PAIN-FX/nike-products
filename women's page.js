let cartDrop = document.getElementById("cartDrop");
let exit = document.getElementById("exit");
let cartBtn = document.getElementById("cartBtn");

cartBtn.addEventListener("click", () => {
    cartDrop.classList.add("appear");
});

// Remove button
exit.addEventListener("click", () => {
    cartDrop.classList.remove("appear");
});