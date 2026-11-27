# Projektin nimi
Ennuste sää

**Tekijä(t):** Mette Holmström ja Jimi Helenius

## Projektisuunnitelma


### Projektin idea
Eri paikkakuntien sääennuste. Sovellus on tarkoitettu kaikille ihmisille, jotka
ovat kiinnostuneita tai halukkaita hakemaan sääennusteita. 

### Suunnitellut toiminnot

Toiminto 1: Kaupungin hakeminen - Käyttäjä voi kirjoittaa haluamanasa kaupungin nimen, jonka perusteella sovellus hakee sääennusteen. 
Toiminto 2: Päivämäärän valitseminen - Käyttäjä voi valita haluamansa päivämäärän ja tarkastella kyseisen päivän sääennustetta. 
Toiminto 3: Sääennusteen näyttäminen - Sovellus näyttää valitun kaupungin ja päivämäärän sääennusteen kolmen tunnin välein. Ennuste sisältää lämpötilan, sääolosuhteet, tuulen nopeuden ja ilmankosteuden.

### Rautalankamalli / luonnos

Rautalankamalli
![Rautalankamalli](images/rautalanka.png)


## Verkkolinkit

- **Julkaistu sovellus:** https://me77e.github.io/Projekti_3/

- **GitHub-repositorio:** https://github.com/me77e/Projekti_3

- **Projektin videoesittely:** [Linkki videoon](https://youtu.be/5mrXCWdTYlc)


## Tietoja sovelluksesta
Ennuste sää verkkosovelluksen tarkoituksena on tarjota käyttäjälle helppo tapa tarkastella eri kaupunkien sääennusteita. Käyttäjä voi syöttää haluamansa kaupungin ja valita päivämäärän, jonka jälkeen sovellus näyttää sääennusteen kolmen tunnin välein. Ennuste sisältää lämpötilan, sääolosuhteet, tuulen nopeuden ja ilmankosteuden.

## Teknologiat

HTML – Verkkosovelluksen rakenne ja lomakekentät.
CSS – Sivuston ulkoasu ja asettelu.
JavaScript – Sovelluksen toiminnallisuus, käyttäjän syötteiden käsittely ja sääennusteiden näyttäminen.
OpenWeatherMap API – Kaupunkien sijaintitietojen ja sääennusteiden hakeminen.
jQuary-kirjasto - 


## Sovelluksen käyttö
Käyttäjä syöttää haluamansa kaupungin ja valitsee päivämäärän, jonka jälkeen hän painaa Hae-painiketta.

Sovellus hyödyntää OpenWeatherMap API -rajapintaa. Ensin sovellus hakee syötetyn kaupungin koordinaatit Geocoding API avulla. Tämän jälkeen se hakee koordinaattien perusteella sääennusteen Forecast API.

JavaScript käsittelee rajapinnasta saadut tiedot ja suodattaa ennusteet käyttäjän valitseman päivämäärän mukaan. Lopuksi sovellus näyttää sääennusteen kolmen tunnin välein sisältäen lämpötilan, sääolosuhteet, tuulen nopeuden ja ilmankosteuden.

Esimerkki kuvan lisäämisestä:

## Kuvakaappaus sovelluksesta
![Kuvakaappaus sovelluksesta](images/nayttökuva.png)

## Tunnetut virheet / puutteet
- Sääennusteen hakeminen onnistuu vain jos päivämäärän syöttää ensin. 
- Sääennusteen saa vain 5 päivää eteenpäin

## Työn jakautuminen
Projektia työstetty yhdessä. 


## Oma arvio ja oppimisen reflektointi

Pohdi työtäsi ja oppimisprosessiasi.

Missä onnistuin?
-Onnistuimme luomaan toimivan sovelluksen, joka tarjoaa käyttäjälle mahdollisuuden hakea haluamansa paikkakunnan sääennusteen ja lisäämään edellisen projektin pohjalle visuaalisuutta sivulle. 

Mikä oli haastavaa? 
- jQuary:stä hakeminen elementtejä. 

Mitä parantaisin, jos aikaa olisi enemmän?

- 

Mitä opin HTML:stä, CSS:stä, JavaScriptistä ja OpenWeatherMap API:sta?
Opimme käyttämään HTML:ää verkkosivun rakenteen luomiseen, CSS:ää ulkoasun muotoiluun ja JavaScriptiä sivun toiminnallisuuksien toteuttamiseen. Lisäksi opimme hyödyntämään OpenWeatherMap API:a reaaliaikaisten säätietojen hakemiseen ja näyttämiseen verkkosovelluksessa. 


Oma arvio projektista: 9/10 pistettä

## Lähteen tai tutoriaalin nimi

OpenWeatherMap API Tutorial 2021 https://www.youtube.com/watch?v=nGVoHEZojiQ&t=559s 

How to Use Weather API for Beginners | Open Weather Map API https://www.youtube.com/watch? v=MdIfZJ08g2I
 
Openweather Current & Forecast https://openweathermap.org/api/current?collection=current_forecast

Kuvalähde

Käytetty tekoälytyökalu: Claude code

Miten työkalua käytettiin: Pyysin tekoälyä auttamaan css tyylin luomisessa rautalankamalli kuvaa hyödyntäen. Käytimme tekoälyä visuaalisen asettelun tukena ja apuna jQuery-kirjaston käyttämiseen. 

## Lisenssi
Tämä projekti on lisensoitu MIT-lisenssillä.

Lisätietoa lisenssin lisäämisestä GitHub-projektiin: https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository