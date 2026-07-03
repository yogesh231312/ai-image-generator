import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {

  const [prompt, setPrompt] = useState("");

  const [image, setImage] = useState("");

//"Ye async function Axios ki help se backend API ko POST request bhejta hai aur response ya error ko handle karta hai."

// Backend ko image prompt bhejne wala function
const generateImage = async () => {

    try {

        // Backend API ko POST request bhejna
        const response = await axios.post(
            "http://localhost:5000/generate-image",
            {
                // Prompt backend ko bhejna
                prompt: prompt
            }
        );

       setImage(response.data.imageUrl);

    } catch (error) {

        // Error aane par console me dikhana
        console.log(error);

    }

};

  return (
    <div className="container">

      <h1>AI Image Generator</h1>

      <input
        type="text"
        placeholder="Enter your prompt..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button onClick={generateImage}>
           Generate Image
      </button>

      {image && (

    <div>

        <img
            src={image}
            alt="Generated"
            width="400"
        />

    </div>

)}

    </div>
  );
}

export default App;