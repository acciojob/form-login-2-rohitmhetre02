
let button1 = document.getElementById("btn");

button1.addEventListener("click", () => {

    let first = document.getElementById("firstName").value;
    let last = document.getElementById("lastName").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;

    alert(
        "First Name: " + first + " " +
        "Last Name: " + last + " " +
        "Phone Number: " + phone + " " +
        "Email ID: " + email
    );

});
