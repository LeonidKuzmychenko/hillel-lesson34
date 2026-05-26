document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault()

    let email = document.getElementById('emailInput').value;
    let password = document.getElementById('passwordInput').value;
    console.log(email);
    console.log(password);

    alert("Успішний логін");
})