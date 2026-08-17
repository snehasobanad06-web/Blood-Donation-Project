const express = require("express");

const app = express();

const PORT = 4000;


// Middleware
app.use(express.json());
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Serve frontend files
app.use(express.static("public"));


// Temporary donor data
let donors = [
    {
        id: 1,
        name: "Rahul",
        age: 22,
        blood_group: "O+",
        location: "Bangalore",
        phone: "9876543210"
    },
    {
        id: 2,
        name: "Ananya",
        age: 24,
        blood_group: "A+",
        location: "Mangalore",
        phone: "9876543211"
    },
    {
        id: 3,
        name: "Kiran",
        age: 28,
        blood_group: "B+",
        location: "Bangalore",
        phone: "9876543212"
    }
];


// Valid blood groups
const validBloodGroups = [
    "A+",
    "A-",
    "B+",
    "B-",
    "AB+",
    "AB-",
    "O+",
    "O-"
];


// =================================================
// GET - Get all donors / Search donors
// =================================================

app.get("/api/donors", (req, res) => {

    try {

        const bloodGroup = req.query.blood_group;
        const location = req.query.location;

        let result = donors;


        // Filter by blood group
        if (bloodGroup) {

            result = result.filter(
                donor => donor.blood_group === bloodGroup
            );

        }


        // Filter by location
        if (location) {

            result = result.filter(
                donor =>
                    donor.location
                        .toLowerCase()
                        .includes(location.toLowerCase())
            );

        }


        res.status(200).json(result);

    } catch (error) {

        res.status(500).json({
            error: "Failed to get donors"
        });

    }

});


// =================================================
// GET - Get one donor by ID
// =================================================

app.get("/api/donors/:id", (req, res) => {

    const id = Number(req.params.id);

    const donor = donors.find(
        donor => donor.id === id
    );


    if (!donor) {

        return res.status(404).json({
            error: "Donor not found"
        });

    }


    res.status(200).json(donor);

});


// =================================================
// POST - Register a new donor
// =================================================

app.post("/api/donors", (req, res) => {

    try {

        const {
            name,
            age,
            blood_group,
            location,
            phone
        } = req.body;


        // Check empty fields
        if (
            !name ||
            !age ||
            !blood_group ||
            !location ||
            !phone
        ) {

            return res.status(400).json({
                error: "All fields are required"
            });

        }


        // Validate age
        if (age < 18 || age > 65) {

            return res.status(400).json({
                error: "Donor age must be between 18 and 65"
            });

        }


        // Validate blood group
        if (!validBloodGroups.includes(blood_group)) {

            return res.status(400).json({
                error: "Invalid blood group"
            });

        }


        // Validate phone number
        if (!/^[0-9]{10}$/.test(phone)) {

            return res.status(400).json({
                error: "Phone number must contain 10 digits"
            });

        }


        // Create donor
        const newDonor = {

            id: donors.length > 0
                ? donors[donors.length - 1].id + 1
                : 1,

            name: name,
            age: Number(age),
            blood_group: blood_group,
            location: location,
            phone: phone

        };


        donors.push(newDonor);


        res.status(201).json({
            message: "Donor registered successfully",
            donor: newDonor
        });

    } catch (error) {

        res.status(500).json({
            error: "Failed to register donor"
        });

    }

});


// =================================================
// PUT - Update donor
// =================================================

app.put("/api/donors/:id", (req, res) => {

    try {

        const id = Number(req.params.id);

        const donor = donors.find(
            donor => donor.id === id
        );


        if (!donor) {

            return res.status(404).json({
                error: "Donor not found"
            });

        }


        const {
            name,
            age,
            blood_group,
            location,
            phone
        } = req.body;


        // Validation
        if (
            !name ||
            !age ||
            !blood_group ||
            !location ||
            !phone
        ) {

            return res.status(400).json({
                error: "All fields are required"
            });

        }


        if (age < 18 || age > 65) {

            return res.status(400).json({
                error: "Age must be between 18 and 65"
            });

        }


        if (!validBloodGroups.includes(blood_group)) {

            return res.status(400).json({
                error: "Invalid blood group"
            });

        }


        if (!/^[0-9]{10}$/.test(phone)) {

            return res.status(400).json({
                error: "Phone number must contain 10 digits"
            });

        }


        // Update donor
        donor.name = name;
        donor.age = Number(age);
        donor.blood_group = blood_group;
        donor.location = location;
        donor.phone = phone;


        res.status(200).json({
            message: "Donor updated successfully",
            donor: donor
        });

    } catch (error) {

        res.status(500).json({
            error: "Failed to update donor"
        });

    }

});


// =================================================
// DELETE - Delete donor
// =================================================

app.delete("/api/donors/:id", (req, res) => {

    try {

        const id = Number(req.params.id);

        const index = donors.findIndex(
            donor => donor.id === id
        );


        if (index === -1) {

            return res.status(404).json({
                error: "Donor not found"
            });

        }


        const deletedDonor = donors.splice(index, 1);


        res.status(200).json({
            message: "Donor deleted successfully",
            donor: deletedDonor[0]
        });

    } catch (error) {

        res.status(500).json({
            error: "Failed to delete donor"
        });

    }

});


// =================================================
// Start Server
// =================================================

app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});