const input = document.querySelector('#name-input');
const output = document.querySelector('#name-output');
function HandleInput(event) {
    if(event.currentTarget.value.trim() === ""){
        return;
    }
    output.textContent = event.currentTarget.value.trim();
}
input.addEventListener("input", HandleInput);