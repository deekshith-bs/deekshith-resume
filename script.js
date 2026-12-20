
function generateResume() {

    // Get user details
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;

    let objective = document.getElementById("objective").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let projects = document.getElementById("projects").value;
    let experience = document.getElementById("experience").value;

    // Display information in resume
    document.getElementById("r-name").innerText =
        name || "Your Name";

    document.getElementById("r-contact").innerText =
        email + " | " + phone + " | " + address;

    document.getElementById("r-objective").innerText =
        objective || "Not provided";

    document.getElementById("r-education").innerText =
        education || "Not provided";

    document.getElementById("r-skills").innerText =
        skills || "Not provided";

    document.getElementById("r-projects").innerText =
        projects || "Not provided";

    document.getElementById("r-experience").innerText =
        experience || "Not provided";
}
