const fs = require("fs").promises;
const path = require("path");
const os = require("os");

const CACHE_DIR = path.join(os.homedir(), ".ipfinder-cache");
const CACHE_FILE = path.join(CACHE_DIR, "lookups.json");

async function ensureCacheDir() {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true });
  } catch (err) {
    // Ignore
  }
}

async function getCacheData() {
  try {
    await ensureCacheDir();
    const data = await fs.readFile(CACHE_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return {};
  }
}

async function getCachedIP(ip) {
  try {
    const cache = await getCacheData();
    const cached = cache[ip];

    if (cached) {
      const age = Date.now() - cached.timestamp;
      const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days

      if (age < maxAge) {
        return cached.data;
      } else {
        delete cache[ip];
        await fs.writeFile(CACHE_FILE, JSON.stringify(cache, null, 2));
      }
    }

    return null;
  } catch {
    return null;
  }
}

async function saveIP(ip, data) {
  try {
    await ensureCacheDir();
    const cache = await getCacheData();

    cache[ip] = {
      data,
      timestamp: Date.now(),
    };

    await fs.writeFile(CACHE_FILE, JSON.stringify(cache, null, 2));
  } catch (err) {
    // Silently fail
  }
}

module.exports = { getCachedIP, saveIP };