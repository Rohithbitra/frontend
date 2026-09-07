const form = document.getElementById("applicationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    if (name === "" || email === "" || phone === "") {

        alert("Please fill in all required fields.");

        return;
    }

    alert("Application submitted successfully!");

    form.reset();

});