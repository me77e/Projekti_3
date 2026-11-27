// API key
const API_KEY = "6690c166668c2a6ddb49a651c8f3990e";

// Näytetään ilmoitus oikeassa sarakkeessa
function naytaViesti(teksti) {
    $("#saaennuste").empty().append($("<p>").text(teksti));
}

$(function () {

    // Valmiin kaupungin valinta pudotusvalikosta
    $("#kaupunki").on("change", function () {
        $("#omaKaupunki").val("");
    });

    // Käyttäjä hakee itse haluamansa kaupungin sääennusteen
    $("form").on("submit", function (event) {
        event.preventDefault();

        const paivamaara = $("#paivamaara").val();
        const oma = $("#omaKaupunki").val().trim();
        const kaupunki = oma !== "" ? oma : $("#kaupunki").val();

        if (paivamaara === "") {
            naytaViesti("Syötä ensin päivämäärä.");
            return;
        }

        if (kaupunki === "") {
            naytaViesti("Valitse tai kirjoita kaupunki.");
            return;
        }

        haetaan_saa(kaupunki, paivamaara);
    });
});

// Haetaan kaupunki ja sen koordinaatit OpenWeatherMapista tai annetaan virheilmoitus
async function haetaan_saa(kaupunki, paivamaara) {
    try {
        const coordinatesData = await $.getJSON(
            "https://api.openweathermap.org/geo/1.0/direct",
            { q: kaupunki, limit: 1, appid: API_KEY }
        );

        if (coordinatesData.length === 0) {
            naytaViesti("Kaupunkia ei löytynyt.");
            return;
        }

        const lat = coordinatesData[0].lat;
        const lon = coordinatesData[0].lon;

        // Haetaan koordinaattien perusteella sääennuste
        const saaennusteData = await $.getJSON(
            "https://api.openweathermap.org/data/2.5/forecast",
            { lat: lat, lon: lon, units: "metric", lang: "fi", appid: API_KEY }
        );

        // Suodatetaan valitun päivän ennusteet
        const paivanSaa = saaennusteData.list.filter(function (item) {
            return item.dt_txt.slice(0, 10) === paivamaara;
        });

        if (paivanSaa.length === 0) {
            naytaViesti("Valitulle päivälle ei löytynyt ennustetta.");
            return;
        }

        // Näytetään sääennuste
        naytaSaa(paivanSaa, coordinatesData[0].name);

    } catch (error) {
        naytaViesti("Virhe: sääennusteen hakeminen epäonnistui.");
    }
}

// Rakennetaan sääkortit: ensimmäinen auki, muut suljettuina
function naytaSaa(paivanSaa, kaupunki) {
    let html = "";

    $.each(paivanSaa, function (index, item) {
        const kello = item.dt_txt.slice(11, 16);
        // Tuulen nuoli osoittaa suuntaan, johon tuuli puhaltaa
        const tuulenSuunta = (item.wind.deg + 180) % 360;

        html += `
            <details class="kortti" ${index === 0 ? "open" : ""}>
                <summary>${kello} ${kaupunki}</summary>
                <div class="kortti-sisalto">
                    <p><i class="bi bi-thermometer-half ikoni"></i> Lämpötila <strong>${item.main.temp.toFixed(0)}</strong></p>
                    <p><i class="bi bi-wind ikoni"></i> Tuuli <strong>${item.wind.speed.toFixed(0)}</strong>
                        <i class="bi bi-arrow-up tuulinuoli" style="transform: rotate(${tuulenSuunta}deg)"></i></p>
                    <p><i class="bi bi-droplet ikoni"></i> Ilmankosteus <strong>${item.main.humidity}%</strong></p>
                    <p class="kuvaus">${item.weather[0].description}</p>
                </div>
            </details>
        `;
    });

    $("#saaennuste").html(html);
}