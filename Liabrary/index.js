
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let data = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.text())
    .then(msg => {
        if (msg.trim() === "Login Successful") {
            alert("Login Successful");
            window.location.href = "home.html";
        } else {
            alert(msg);
        }
    })
    .catch(err => {
        console.error("Login Error:", err);
        alert("Login Failed");
    });
});
