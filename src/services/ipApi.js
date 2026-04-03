const axios = require("axios");

async function fetchFromIpApi(ip) {
  const url = ip
    ? `http://ip-api.com/json/${ip}?fields=query,country,city,regionName,isp,timezone,lat,lon`
    : `http://ip-api.com/json/?fields=query,country,city,regionName,isp,timezone,lat,lon`;

  try {
    const { data } = await axios.get(url, { timeout: 5000 });

    if (data.status === "fail") {
      throw new Error(data.message || "IP lookup failed");
    }

    return {
      ip: data.query,
      country: data.country,
      city: data.city,
      region: data.regionName,
      isp: data.isp,
      timezone: data.timezone,
      lat: data.lat,
      lon: data.lon,
    };
  } catch (err) {
    throw new Error(`IP-API: ${err.message}`);
  }
}

module.exports = { fetchFromIpApi };