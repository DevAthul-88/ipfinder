const axios = require("axios");

async function fetchFromIpInfo(ip) {
  const url = ip
    ? `https://ipinfo.io/${ip}/json`
    : `https://ipinfo.io/json`;

  try {
    const { data } = await axios.get(url, { timeout: 5000 });

    const [lat, lon] = (data.loc || "").split(",").map(v => v.trim());

    return {
      ip: data.ip,
      country: data.country,
      city: data.city,
      region: data.region,
      isp: data.org,
      timezone: data.timezone,
      lat,
      lon,
    };
  } catch (err) {
    throw new Error(`IPInfo: ${err.message}`);
  }
}

module.exports = { fetchFromIpInfo };