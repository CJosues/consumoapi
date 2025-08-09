document.getElementById("buscar").addEventListener("click", () => {
  const ciudad = document.getElementById("ciudad").value.trim();

  if (ciudad === "") {
    alert("Por favor, escribe una ciudad.");
    return;
  }

  fetch(`https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=${ciudad}`, {
    method: "GET",
    headers: {
      "x-rapidapi-host": "weather-by-api-ninjas.p.rapidapi.com",
      "x-rapidapi-key": "1d188ad9c2msh537d145e40fbcd5p176830jsn988f00d5372a"
    }
  })

  
  .then(response => response.json())
  .then(data => {
    mostrarClima(data, ciudad);
  })
  .catch(error => {
    console.error("Error al obtener eldato :", error);
    document.getElementById("resultado").innerHTML = `
      <div class="col-md-6 text-center text-danger">
        <p>revisa tu conexion, o si es correcta la ciudad.</p>
      </div>
    `;
  });
});

function mostrarClima(data, ciudad) {
  document.getElementById("resultado").innerHTML = `
    <div class="col-md-6 text-center">
      <h3>Clima en ${ciudad}</h3>
      <p><strong>Temperatura:</strong> ${data.temp} °C</p>
      <p><strong>Humedad:</strong> ${data.humidity} %</p>
      <p><strong>Velocidad del viento:</strong> ${data.wind_speed} m/s</p>
      <p><strong>Min:</strong> ${data.min_temp} °C | <strong>Max:</strong> ${data.max_temp} °C</p>
    </div>
  `;
}
