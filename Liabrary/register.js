document.getElementById("form").addEventListener("submit", async function (e) {
  e.preventDefault();

  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("cpassword").value;

  if (password !== confirmPassword) {
    document.getElementById("error").innerHTML =
      "Password and Confirm Password must match";
    return;
  }

  document.getElementById("error").innerHTML = "";

  let user = {
    firstName: document.getElementById("firstname").value,
    lastName: document.getElementById("lastname").value,
    email: document.getElementById("email").value,
    password: password,
  };

  try {
    const res = await fetch("http://localhost:8080/Api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    const result = await res.text();

    console.log("Status:", res.status);
    console.log("Response:", result);

    if (!res.ok) {
      throw new Error(result || "Registration failed");
    }

    alert("Registration Successful! Please Login.");

    window.location.href = "index.html";
  } catch (err) {
    console.error("Registration Error:", err);
    alert("Registration Failed: " + err.message);
  }
});
