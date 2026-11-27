let cartDrop = document.getElementById("cartDrop");
let exit = document.getElementById("exit");
let cartBtn = document.getElementById("cartBtn");

// Open and close Cart
cartBtn.addEventListener("click", () => {
    cartDrop.classList.add("appear");
});

// Close button
exit.addEventListener("click", () => {
    cartDrop.classList.remove("appear");
});