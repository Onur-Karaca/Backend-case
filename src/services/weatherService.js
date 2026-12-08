import { response } from "express";

const geocodingUrl = process.env.GEOCODİNG_API_URL ||

    "https://geocoding-api.open-meteo.com/v1/search";

const weatherUrl = process.env.WEATHER_APİ_URL || 
    
     "https://api.open-meteo.com/v1/forecast";

    const getweather = (city) => {

        return fetch(`${geocodingUrl}?name=${encodeURIComponent(city)}$count=1`,{

            signal: AbortSignal.timeout(3000)
        })

        .then((response) => {

            if (!response.ok){
                throw new Error("Şehir bilgisi alinmadi");
            }
        })

        .then((data) => {

            if (!data.result || data.result.length === 0 ){

                throw new Error("Şehir bulunamadi");
            }
                const latitude = data.result[0].latitude;
                const longtude = data.result[0].longtude;

                    return fetch(`${weatherUrl}?latitude=${latitude}&longitude={longitude}&current=temperature_2m`,{
                        signal: AbortSignal.timeout(3000)
                    })
            .then((response) => {
                
                if (!response.ok){
                    
                    throw new Error("hava durumu alinamadi");
                }
                return response.json();
            })
            
                .then((data) => {

                    if (!data.current || !Number.isFinite(data.current.temperature_2m)){
                        return null;
                    }
                        return data.current.temperature_2m;
                })
            .catch ((error) => {
                console.error("Weather API hatasi:", error.message);

                return null;
            });

        });
    };

    export {getweather};



