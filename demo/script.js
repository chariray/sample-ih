const btn = document.querySelector("#btn");
const display = document.querySelector("#display");

display.addEventListener("mouseover", function () {
    display.style.backgroundColor = "red";
    display.textContent = "mouse over"
});

display.addEventListener("mouseout", function () {
    display.style.backgroundColor = "gray";
    display.textContent = "mouse out"
});




