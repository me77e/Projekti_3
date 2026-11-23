// API key
const API_KEY = "6690c166668c2a6ddb49a651c8f3990e";

const kaupunkiLista = document.getElementById("kaupunki");
const omaKaupunki = document.getElementById("omaKaupunki");
const form = document.querySelector("form");
const paivamaaraInput = document.getElementById("paivamaara");
const saaennuste = document.getElementById("saaennuste");

// Näytetään ilmoitus oikeassa sarakkeessa
function naytaViesti(teksti) {
    saaennuste.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = teksti;
    saaennuste.appendChild(p);
}

// Valmiin kaupungin valinta pudotusvalikosta
kaupunkiLista.addEventListener("change", function () {
    omaKaupunki.value = "";
});

// Käyttäjä hakee itse haluamansa kaupungin sääennusteen
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const paivamaara = paivamaaraInput.value;
    let kaupunki = "";

    if (paivamaara === "") {
        naytaViesti("Syötä ensin päivämäärä.");
        return;
    }

    if (omaKaupunki.value.trim() !== "") {
        kaupunki = omaKaupunki.value.trim();
    } else {
        kaupunki = kaupunkiLista.value;
    }

    if (kaupunki === "") {
        naytaViesti("Valitse tai kirjoita kaupunki.");
        return;
    }

    haetaan_saa(kaupunki, paivamaara);
});

// Haetaan kaupunki ja sen koordinaatit OpenWeatherMapista tai annetaan virheilmoitus
async function haetaan_saa(kaupunki, paivamaara) {
    try {
        const coordinatesUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(kaupunki)}&limit=1&appid=${API_KEY}`;

        const coordinatesResponse = await fetch(coordinatesUrl);
        const coordinatesData = await coordinatesResponse.json();

        if (!coordinatesResponse.ok) {
            throw new Error("Haku epäonnistui.");
        }

        if (coordinatesData.length === 0) {
            naytaViesti("Kaupunkia ei löytynyt.");
            return;
        }

        const lat = coordinatesData[0].lat;
        const lon = coordinatesData[0].lon;

        // Haetaan koordinaattien perusteella sääennuste
        const ennusteUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=fi&appid=${API_KEY}`;

        const saaennusteResponse = await fetch(ennusteUrl);
        const saaennusteData = await saaennusteResponse.json();

        if (!saaennusteResponse.ok) {
            throw new Error("Sääennusteen hakeminen epäonnistui.");
        }

        // Suodatetaan valitun päivän ennusteet
        const paivanSaa = saaennusteData.list.filter(item => {
            const paivamaaraAPI = item.dt_txt.slice(0, 10);
            return paivamaaraAPI === paivamaara;
        });

        if (paivanSaa.length === 0) {
            naytaViesti("Valitulle päivälle ei löytynyt ennustetta.");
            return;
        }

        // Näytetään sääennuste
        naytaSaa(paivanSaa, coordinatesData[0].name);

    } catch (error) {
        naytaViesti("Virhe: " + error.message);
    }
}

// Rakennetaan sääkortit: ensimmäinen auki, muut suljettuina
function naytaSaa(paivanSaa, kaupunki) {
    let html = "";

    paivanSaa.forEach((item, index) => {
        const kello = item.dt_txt.slice(11, 16);
        // Tuulen nuoli osoittaa suuntaan, johon tuuli puhaltaa
        const tuulenSuunta = (item.wind.deg + 180) % 360;

        html += `
            <details class="kortti" ${index === 0 ? "open" : ""}>
                <summary>${kello} ${kaupunki}</summary>
                <div class="kortti-sisalto">
                    <p><span class="ikoni">🌡️</span> Lämpötila <strong>${item.main.temp.toFixed(0)}</strong></p>
                    <p><span class="ikoni">💨</span> Tuuli <strong>${item.wind.speed.toFixed(0)}</strong>
                        <span class="tuulinuoli" style="transform: rotate(${tuulenSuunta}deg)">↑</span></p>
                    <p><span class="ikoni">💧</span> Ilmankosteus <strong>${item.main.humidity}%</strong></p>
                    <p class="kuvaus">${item.weather[0].description}</p>
                </div>
            </details>
        `;
    });

    saaennuste.innerHTML = html;
}