function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    console.log(name, name.lenght);
    if (name === '' || email === '' || message === '') {
        alert("Todos os campos são obrigatórios");
        return false;
    }

    if (name.lenght < 3 || name.lenght > 50) {
        alert("Nome entre 3 e 50 caracteres");
        return false;
    }

    if (email.lenght < 5 || email.lenght > 50) {
        alert("Email entre 5 e 50 caracteres");
        return false;
    }

    const emailPatern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPatern.test(email)) {
        alert("Informe um email válido");
        return false;
    }

    return true;
}

document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();
    if (validateForm()) {
        alert("Formulário enviado");
    }

});