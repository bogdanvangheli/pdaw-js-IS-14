const email = document.getElementById("email");
const parola = document.getElementById("parola");
const parola2 = document.getElementById("parola2");
const acord = document.getElementById("acord");
const buton = document.getElementById("buton");
const eroareEmail = document.getElementById("eroare-email");
const eroareParola = document.getElementById("eroare-parola");
const eroareParola2 = document.getElementById("eroare-parola2");

function verificaEmail() {
    if (email.value.includes("@")) {
        email.classList.remove("invalid");
        eroareEmail.style.display = "none";
        return true;
    }
    email.classList.add("invalid");
    eroareEmail.style.display = "block";
    return false;
}

function verificaParola() {
    if (parola.value.length >= 6) {
        parola.classList.remove("invalid");
        eroareParola.style.display = "none";
        return true;
    }
    parola.classList.add("invalid");
    eroareParola.style.display = "block";
    return false;
}

function verificaParola2() {
    if (parola2.value === parola.value) {
        parola2.classList.remove("invalid");
        eroareParola2.style.display = "none";
        return true;
    }
    parola2.classList.add("invalid");
    eroareParola2.style.display = "block";
    return false;
}

buton.addEventListener("click", function () {
    verificaEmail();
    verificaParola();
    verificaParola2();
});