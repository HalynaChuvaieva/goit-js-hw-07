const input = document.querySelector('#name-input');
const output = document.querySelector('#name-output');
function HandleInput(event) {
    if(event.currentTarget.value.trim() !== ""){
    output.textContent = event.currentTarget.value.trim();
    }
    if(event.currentTarget.value === ""){
        output.textContent = "Anonymous";
    }
}
input.addEventListener("input", HandleInput);