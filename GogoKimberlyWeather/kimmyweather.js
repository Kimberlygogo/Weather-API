// Your OpenWeatherMap API Key
const apiKey = "d7517172effba0e33965d7e44c18f4c5";

// Get the app container
const app = document.getElementById("app");

// Set body styles
document.body.style.backgroundColor = "#FFE4EC"; // pastel pink
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.color = "#333";

// --- Top Panel ---
const topPanel = document.createElement("div");
topPanel.style.marginTop = "20px";
topPanel.style.textAlign = "center";

// City label
const cityLabel = document.createElement("label");
cityLabel.innerText = "🌸 City: ";
cityLabel.style.fontWeight = "bold";
cityLabel.style.fontSize = "16px";

// City input
const cityInput = document.createElement("input");
cityInput.type = "text";
cityInput.placeholder = "Enter city name";
cityInput.style.padding = "8px";
cityInput.style.fontSize = "14px";
cityInput.style.borderRadius = "5px";
cityInput.style.border = "none";
cityInput.style.outline = "none";

// Button
const getWeatherBtn = document.createElement("button");
getWeatherBtn.innerText = "✨ Get Weather ✨";
getWeatherBtn.style.padding = "8px 15px";
getWeatherBtn.style.marginLeft = "10px";
getWeatherBtn.style.fontWeight = "bold";
getWeatherBtn.style.backgroundColor = "#FF69B4"; // Hot pink
getWeatherBtn.style.color = "white";
getWeatherBtn.style.border = "none";
getWeatherBtn.style.borderRadius = "5px";
getWeatherBtn.style.cursor = "pointer";

getWeatherBtn.onmouseover = () => getWeatherBtn.style.backgroundColor = "#FF85C1";
getWeatherBtn.onmouseout = () => getWeatherBtn.style.backgroundColor = "#FF69B4";

// Append top panel elements
topPanel.appendChild(cityLabel);
topPanel.appendChild(cityInput);
topPanel.appendChild(getWeatherBtn);

// --- Center Panel ---
const centerPanel = document.createElement("div");
centerPanel.style.marginTop = "50px";
centerPanel.style.textAlign = "center";

// Temperature label
const tempLabel = document.createElement("div");
tempLabel.innerText = "-- °C";
tempLabel.style.fontFamily = "Consolas, monospace";
tempLabel.style.fontSize = "60px";
tempLabel.style.color = "#BA68C8"; // soft purple

// Description label
const descLabel = document.createElement("div");
descLabel.innerText = "🌤 Weather Description 🌤";
descLabel.style.fontSize = "22px";
descLabel.style.color = "#555";
descLabel.style.marginTop = "10px";

// Append center panel elements
centerPanel.appendChild(tempLabel);
centerPanel.appendChild(descLabel);

// Append panels to app
app.appendChild(topPanel);
app.appendChild(centerPanel);

// --- Function to fetch weather ---
async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        alert("💗 Please enter a city name 💗");
        return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();

        const temp = data.main.temp;
        const desc = data.weather[0].description;

        tempLabel.innerText = temp + " °C";
        descLabel.innerText = "💖 " + desc.toUpperCase() + " 💖";
    } catch (error) {
        alert("❌ City not found 💔");
        console.error(error);
    }
}

// --- Event listeners ---
getWeatherBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keydown", e => { if (e.key === "Enter") getWeather(); });
