
function calculateRainwater() {
    const area = Number(document.getElementById("area").value);
    const rainfall = Number(document.getElementById("rainfall").value);
    const coefficient = Number(document.getElementById("roof").value);
    const result = document.getElementById("result");

    if (!Number.isFinite(area) || !Number.isFinite(rainfall) ||
        area <= 0 || rainfall <= 0) {
        result.innerHTML = "<p>Please enter valid values.</p>";
        return;
    }

    const water = area * rainfall * coefficient;
    localStorage.setItem("rainwaterResult", water);

    result.innerHTML = `
        <h3>Estimated Rainwater Collection</h3>
        <h2>${water.toLocaleString("en-IN")} Litres/Year</h2>
        <p>Your building has potential to collect rainwater.</p>
        <a href="result.html" class="btn">View Recommendations</a>
    `;
}
