const API_URL = "https://script.google.com/macros/s/AKfycbw5AUcAh8zdmu64UXl7uTm3bqwaE5Uc_9mcIuuPbp1aEmr3e6jHCOWUNqz09e-cs1e0FA/exec";

const form = document.getElementById("registrationForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const params = new URLSearchParams({

        action: "register",

        name: document.getElementById("name").value,

        father: document.getElementById("father").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        city: document.getElementById("city").value,

        course: document.getElementById("course").value

    });

    try {

        const response = await fetch(API_URL + "?" + params.toString());

        const result = await response.json();

        if (result.success) {

            alert(result.message);

            form.reset();

        } else {

            alert("Registration failed.");

        }

    } catch (error) {

        console.error(error);

        alert("Could not connect to the server.");

    }

});