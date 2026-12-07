
document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    if (name === "" || email === "" || age === "" || course === "" || password === "") {

        message.innerHTML = "Please fill all fields!";
        message.style.color = "red";

    }

    else if (!email.includes("@") || !email.includes(".")) {

        message.innerHTML = "Please enter a valid email!";
        message.style.color = "red";

    }

    else if (password.length < 6) {

        message.innerHTML = "Password must be at least 6 characters!";
        message.style.color = "red";

    }

    else {

        message.innerHTML = "Registration Successful!";
        message.style.color = "green";

        document.getElementById("registrationForm").reset();

    }

});
