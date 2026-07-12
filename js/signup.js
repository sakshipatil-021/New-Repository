const signupForm = document.querySelector("form");

signupForm.addEventListener("submit", function(event)  {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("signup Successful!");
    window.location.href = "index.html"
});