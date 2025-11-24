var userName = document.getElementById("name");
var email = document.getElementById("email");
var age = document.getElementById("age");
var password = document.getElementById("password");
var contocton = document.getElementById("contocton");
var cnic = document.getElementById("cnic");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var ageError = document.getElementById("ageError");
var passwordError = document.getElementById("passwordError");
var contactError = document.getElementById("contactError");

var submitBtn = document.getElementById("submitBtn");
var resetBtn = document.getElementById("resetBtn");
var generateBtn = document.getElementById("generateBtn");
var themeSwitch = document.getElementById("themeSwitch");
var body = document.body;

(function initTheme() {
    var t = localStorage.getItem('theme') || 'dark';
    if (t === 'light') body.classList.add('light');
})();
themeSwitch.addEventListener('click', function () {
    body.classList.toggle('light');
    var isLight = body.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

function clearErrors() {
    nameError.innerText = "";
    emailError.innerText = "";
    ageError.innerText = "";
    passwordError.innerText = "";
    contactError.innerText = "";
}

function validateAllInputs() {
    var hasError = false;
    clearErrors();

    if (userName.value.trim() === "") {
        nameError.innerText = "Please enter username";
        hasError = true;
    } else if (userName.value.trim().length < 5) {
        nameError.innerText = "more then 5 letter"; hasError = true;
    }

    if (email.value.trim() === "") {
        emailError.innerText = "Please enter email address";
        hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        emailError.innerText = "please enter valid email adderss";
        hasError = true;
    }

    if (age.value === "") {
        ageError.innerText = "Please enter age";
        hasError = true;
    } else if (Number(age.value) < 18) {
        ageError.innerText = "not able to get cnic";
        hasError = true;
    }

    if (password.value.trim() === "") {
        passwordError.innerText = "Please must enter pasword";
        hasError = true;
    } else if (password.value.length < 8) {
        passwordError.innerText = "more then 8 letter";
        hasError = true;
    }

    var contactValue = contocton.value.trim();
    if (contactValue === "") {
        contactError.innerText = "Please must enter contocton";
        hasError = true;
    } else if (contactValue.replace(/\D/g, '').length < 11) {
        contactError.innerText = "more then 11 letter";
        hasError = true;
    }

    return !hasError;
}

function generateCNICString() {
    var d4 = "";
    var d8 = "";
    var d1 = "";
    while (d4.length < 4) {
         d4 += Math.floor(Math.random() * 10);
         }
    while (d8.length < 8) { 
        d8 += Math.floor(Math.random() * 10);
     }
    d1 = Math.floor(Math.random() * 10).toString();
    return d4 + d8 + d1;
}

function formatCNICFromDigits(d) {
    return d.substring(0, 4) + "-" + d.substring(4, 12) + "-" + d.substring(12);
}

function showCNICAnimated(formatted) {
    cnic.classList.remove("animate");
    void cnic.offsetWidth;
    cnic.textContent = formatted;
    cnic.classList.add("animate");
    setTimeout((
    ) => cnic.classList.remove("animate"), 1200);
}   

generateBtn.addEventListener("click", function () {
    if (!validateAllInputs()) {
        cnic.textContent = "Fill all inputs first!";
        return;
    }
    var digits = generateCNICString();
    var formatted = formatCNICFromDigits(digits);
    showCNICAnimated(formatted);
});

submitBtn.addEventListener("click", function () {
    if (!validateAllInputs()) return;
    var digits = generateCNICString();
    var formatted = formatCNICFromDigits(digits);
    showCNICAnimated(formatted);
    var old = submitBtn.innerHTML;
    submitBtn.innerHTML = "Done ✓";
    submitBtn.classList.add("primary");
    setTimeout(() => {
        submitBtn.innerHTML = old;
        submitBtn.classList.remove("primary");
    }, 1200);
});

resetBtn.addEventListener("click", function () {
    userName.value = "";
    email.value = "";
    age.value = "";
    password.value = "";
    contocton.value = "";
    cnic.textContent = "fill data or generate cnic";
    clearErrors();
});

document.querySelectorAll("input").forEach(function (inp) {
    inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") submitBtn.click();
    });
});
