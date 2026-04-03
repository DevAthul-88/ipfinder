const dns = require("dns").promises;

function isIP(input) {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (!ipv4Regex.test(input)) return false;

  const parts = input.split(".");
  return parts.every(part => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}

async function resolveDomain(domain) {
  try {
    const res = await dns.resolve4(domain);
    if (!res || res.length === 0) {
      throw new Error("No records found");
    }
    return res[0];
  } catch (err) {
    throw new Error(`Could not resolve domain: ${domain}`);
  }
}

module.exports = { isIP, resolveDomain };