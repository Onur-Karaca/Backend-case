const geocodingUrl = process.env.GEOCODING_API_URL ||
    "https://geocoding-api.open-meteo.com/v1/search";

const weatherUrl = process.env.WEATHER_API_URL ||
    "https://api.open-meteo.com/v1/forecast";

const getWeather = (city) => {

    return fetch(`${geocodingUrl}?name=${encodeURIComponent(city)}&count=1`, {
        signal: AbortSignal.timeout(3000)
    })

    .then((response) => {

        if (!response.ok) {
            throw new Error("Sehir bilgisi alinamadi");
        }

        return response.json();
    })

    .then((data) => {

        if (!data.results || data.results.length === 0) {
            throw new Error("Sehir bulunamadi");
        }

        const latitude = data.results[0].latitude;
        const longitude = data.results[0].longitude;

        return fetch(`${weatherUrl}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`, {
            signal: AbortSignal.timeout(3000)
        });
    })

    .then((response) => {

        if (!response.ok) {
            throw new Error("Hava durumu alinamadi");
        }

        return response.json();
    })

    .then((data) => {

        if (!data.current ||
            !Number.isFinite(data.current.temperature_2m)) {
            return null;
        }

        return data.current.temperature_2m;
    })

    .catch((error) => {

        console.error("Weather API hatasi:", error.message);

        return null;
    });
};

export { getWeather };