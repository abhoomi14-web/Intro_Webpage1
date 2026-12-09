
function showProfile(name) {

    let message = document.getElementById("message");

    if (name === "Anmol") {

        message.innerHTML =
            "You are viewing Anmol's profile! Web Developer.";

    }

    else if (name === "Aarav") {

        message.innerHTML =
            "You are viewing Aarav's profile! UI/UX Designer.";

    }

    else if (name === "Priya") {

        message.innerHTML =
            "You are viewing Priya's profile! Programmer.";

    }

}
