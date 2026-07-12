const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === "" || password === "") {
        alert("Please enter Email and Password!");
        return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if(user === null) {
        alert("Account not found! Please Signup first.");
        return;
    }

    if (email === user.email && password === user.password) {
        alert("Login successful!");
        window.location.href = "products.html";


    } else {
        alert("Invalid Email or Pssword!")
    }

});
