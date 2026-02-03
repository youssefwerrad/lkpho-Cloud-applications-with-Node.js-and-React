 // Import the Express.js library
const express = require('express');
const axios = require('axios');

// Create an instance of an Express application
const app = new express();

// Serve static files from the 'cad220_staticfiles' directory
app.use(express.static('cad220_staticfiles'));

// Define a route to translate text to Spanish
app.get("/translate", async (req, res) => {
    try {
        const text = req.query.textToTranslate;
        if (!text) {
            return res.status(400).send("No text provided for translation");
        }
        // Using a memory free translation API for demonstration purposes
        const response = await axios.get(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|es`);
        const translatedText = response.data.responseData.translatedText;
        res.send(translatedText);
    } catch (error) {
        console.error("Error during translation:", error);
        res.status(500).send("Error during translation");
    }
});
// Start the server and listen on port 3333
app.listen(3333, () => {
    console.log(`Listening at http://localhost:3333`);
});
