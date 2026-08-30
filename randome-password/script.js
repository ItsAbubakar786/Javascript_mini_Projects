// RANDOM PASSWORD GENERATOR

function generatePassword(
    length,
    includeLowercase,
    includeUppercase,
    includeNumbers,
    includeSpecialChars
) {

    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";

    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const numberChars = "0123456789";

    const specialChars = "!@#$%^&*()_+[]{}|;:,.<>?";

    let allowChars = "";

    let password = "";


    // Add selected character types

    allowChars += includeLowercase ? lowercaseChars : "";

    allowChars += includeUppercase ? uppercaseChars : "";

    allowChars += includeNumbers ? numberChars : "";

    allowChars += includeSpecialChars ? specialChars : "";


    // Validate password length

    if (length <= 0) {

        return "Password length must be greater than 0.";

    }


    // Validate character selection

    if (allowChars.length === 0) {

        return "At least one character type must be selected.";

    }


    // Generate password

    for (let i = 0; i < length; i++) {

        const randomIndex =
            Math.floor(Math.random() * allowChars.length);

        password += allowChars[randomIndex];

    }


    return password;
}


// HTML ELEMENTS

const passwordInput =
    document.getElementById("password");

const lengthInput =
    document.getElementById("length");

const lowercaseCheckbox =
    document.getElementById("lowercase");

const uppercaseCheckbox =
    document.getElementById("uppercase");

const numbersCheckbox =
    document.getElementById("numbers");

const specialCheckbox =
    document.getElementById("special");

const generateBtn =
    document.getElementById("generateBtn");

const copyBtn =
    document.getElementById("copyBtn");


// GENERATE PASSWORD

generateBtn.addEventListener("click", function () {

    const password = generatePassword(

        Number(lengthInput.value),

        lowercaseCheckbox.checked,

        uppercaseCheckbox.checked,

        numbersCheckbox.checked,

        specialCheckbox.checked

    );


    passwordInput.value = password;

});


// COPY PASSWORD

copyBtn.addEventListener("click", function () {

    if (passwordInput.value === "") {

        return;

    }


    navigator.clipboard.writeText(passwordInput.value);


    copyBtn.textContent = "Copied!";


    setTimeout(function () {

        copyBtn.textContent = "Copy";

    }, 1500);

});