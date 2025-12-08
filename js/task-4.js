const form = document.querySelector('.login-form');
form.addEventListener("submit", handleSubmit);
function handleSubmit(event){
    event.preventDefault();
    const form = event.target;
    if(form.elements.email.value.trim() === "" || form.elements.password.value.trim() === ""){
        alert('All form fields must be filled in');
    }
    else{
        const data = {};
        data.email = form.elements.email.value.trim();
        data.password = form.elements.password.value.trim();
        console.log(data);
        form.reset();
    }
}