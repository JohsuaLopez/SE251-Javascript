const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Location of the JSON file
const jeepFile = path.join(__dirname, 'jeep.json');

// Read Jeep records from JSON file
function getJeeps() {
    const data = fs.readFileSync(jeepFile, 'utf8');
    return JSON.parse(data);
}

// Serve the landing page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// GET all Jeep records
app.get('/jeeps', (req, res) => {
    try {
        const jeeps = getJeeps();

        res.json(jeeps);

    } catch (error) {
        res.status(500).json({
            message: 'Error reading Jeep data',
            error: error.message
        });
    }
});

// GET a Jeep by VIN
app.get('/jeeps/:vin', (req, res) => {
    try {
        const jeeps = getJeeps();

        const jeep = jeeps.find(
            item => item.VIN === req.params.vin
        );

        if (!jeep) {
            return res.status(404).json({
                message: 'Jeep not found'
            });
        }

        res.json(jeep);

    } catch (error) {
        res.status(500).json({
            message: 'Error reading Jeep data',
            error: error.message
        });
    }
});

// Start Express server
app.listen(PORT, () => {
    console.log(`Jeep API running at http://localhost:${PORT}`);
});