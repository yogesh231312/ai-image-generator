//"Ye router frontend se prompt receive karta hai aur JSON response ke saath wapas bhejta hai."

// Express ko import karna
const express = require("express");

// Router banana
const router = express.Router();

// Image generate route banana
router.post("/generate-image", (req, res) => {

    // Frontend se prompt lena
    const { prompt } = req.body;

    // Prompt ko console me dikhana
    console.log(prompt);

   // Prompt ko URL ke liye encode karna
const imageUrl =
    `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

// Response frontend ko bhejna
res.json({
    success: true,
    imageUrl: imageUrl
});

});

// Router export karna
module.exports = router;