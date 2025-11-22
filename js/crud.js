var form = document.getElementById("contactForm");
var message = document.getElementById("message");

var nameInput = document.getElementById("name");
var email = document.getElementById("email");
var phone = document.getElementById("number");
var age = document.getElementById("age");
var password = document.getElementById("password");
var repassword = document.getElementById("repassword");

var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var phonePattern = /^[0-9]{10,15}$/;
var passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

form.addEventListener("submit", function(e) {
    e.preventDefault();
    message.innerHTML = "";

    if (nameInput.value.trim() === "") {
        message.innerHTML = `<p style="color:red">Name is required</p>`;
        return;
    }

    if (!emailPattern.test(email.value.trim())) {
        message.innerHTML = `<p style="color:red">Invalid email format</p>`;
        return;
    }

    if (!phonePattern.test(phone.value.trim())) {
        message.innerHTML = `<p style="color:red">Phone number must contain only numbers (10–15 digits)</p>`;
        return;
    }

    if (age.value.trim() === "" || age.value < 10 || age.value > 99) {
        message.innerHTML = `<p style="color:red">Enter a valid age</p>`;
        return;
    }

    if (!passwordPattern.test(password.value.trim())) {
        message.innerHTML = `<p style="color:red">
        Password must be at least 8 characters and contain letters + numbers
        </p>`;
        return;
    }

    if (password.value !== repassword.value) {
        message.innerHTML = `<p style="color:red">Passwords do not match</p>`;
        return;
    }


    message.innerHTML = `<p style="color:green">Form submitted successfully ✔️</p>`;
});