const axios = require("axios");

async function getCoordinates(location) {
    try {
        const response = await axios.get(
            "https://nominatim.openstreetmap.org/search",
            {
                params: {
                    q: location,
                    format: "json",
                    limit: 1
                },
                headers: {
                    "User-Agent": "MajorProject/1.0"
                }
            }
        );

        console.log("API Response =", response.data);

        if(response.data.length > 0){
            return {
                lat: parseFloat(response.data[0].lat),
                lng: parseFloat(response.data[0].lon)
            };
        }

        return null;
    } catch(err) {
        console.log("ERROR =", err.message);
        return null;
    }
}

module.exports = getCoordinates;