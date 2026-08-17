const donorForm = document.getElementById("donorForm");
const donorList = document.getElementById("donorList");
const message = document.getElementById("message");


// Load donors when page opens
window.addEventListener("DOMContentLoaded", () => {
    findDonors();
});


// ==========================================
// REGISTER DONOR - POST
// ==========================================

donorForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const bloodGroup = document.getElementById("bloodGroup").value;
    const location = document.getElementById("location").value.trim();
    const phone = document.getElementById("phone").value.trim();


    if (!name || !age || !bloodGroup || !location || !phone) {
        message.textContent = "Please fill all fields.";
        return;
    }


    if (age < 18 || age > 65) {
        message.textContent = "Age must be between 18 and 65.";
        return;
    }


    if (!/^[0-9]{10}$/.test(phone)) {
        message.textContent = "Phone number must contain 10 digits.";
        return;
    }


    try {

        const response = await fetch("/api/donors", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                age: age,
                blood_group: bloodGroup,
                location: location,
                phone: phone
            })

        });


        const data = await response.json();


        if (!response.ok) {
            throw new Error(data.error || "Registration failed");
        }


        message.textContent =
            "Donor registered successfully!";


        donorForm.reset();


        // Immediately reload donor list
        findDonors();


    } catch (error) {

        message.textContent = error.message;

    }

});


// ==========================================
// FIND DONORS - GET
// ==========================================

async function findDonors() {

    donorList.innerHTML = "<p>Loading donors...</p>";


    const bloodGroup =
        document.getElementById("searchBloodGroup").value;

    const location =
        document.getElementById("searchLocation").value.trim();


    let url = "/api/donors";

    const params = new URLSearchParams();


    if (bloodGroup) {
        params.append("blood_group", bloodGroup);
    }


    if (location) {
        params.append("location", location);
    }


    if (params.toString()) {
        url += "?" + params.toString();
    }


    try {

        const response = await fetch(url);


        const data = await response.json();


        if (!response.ok) {
            throw new Error(data.error || "Failed to get donors");
        }


        displayDonors(data);


    } catch (error) {

        donorList.innerHTML =
            `<p>Error: ${error.message}</p>`;

    }

}


// ==========================================
// DISPLAY DONORS
// ==========================================

function displayDonors(donors) {

    donorList.innerHTML = "";


    if (!Array.isArray(donors) || donors.length === 0) {

        donorList.innerHTML =
            "<p>No donors found.</p>";

        return;

    }


    const container =
        document.createElement("div");

    container.className =
        "donor-container";


    donors.forEach((donor) => {

        const card =
            document.createElement("div");

        card.className =
            "donor-card";


        card.innerHTML = `

            <h3>${donor.name}</h3>

            <p>
                <strong>Blood Group:</strong>
                ${donor.blood_group}
            </p>

            <p>
                <strong>Age:</strong>
                ${donor.age}
            </p>

            <p>
                <strong>Location:</strong>
                ${donor.location}
            </p>

            <p>
                <strong>Phone:</strong>
                ${donor.phone}
            </p>

            <button
                class="delete-btn"
                onclick="deleteDonor(${donor.id})">

                Delete

            </button>

        `;


        container.appendChild(card);

    });


    donorList.appendChild(container);

}


// ==========================================
// DELETE DONOR - DELETE
// ==========================================

async function deleteDonor(id) {

    const confirmation =
        confirm("Are you sure you want to delete this donor?");


    if (!confirmation) {
        return;
    }


    try {

        const response =
            await fetch(`/api/donors/${id}`, {
                method: "DELETE"
            });


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.error || "Failed to delete donor"
            );

        }


        alert("Donor deleted successfully.");


        findDonors();


    } catch (error) {

        alert(error.message);

    }

}