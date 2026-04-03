# ipfinder ⚡

A fast, simple IP geolocation lookup tool from the CLI. Get country, city, ISP, timezone, and coordinates for any IP address or domain.

## Features

- 🚀 **Fast** — Dual API support with automatic fallback
- 💾 **Cached** — 7-day local caching to avoid repeated lookups
- 🎨 **Pretty** — Beautiful colored CLI output with formatted tables
- 🔍 **Domain Support** — Automatically resolves domains to IPs
- 📊 **JSON Output** — Export results as JSON for scripting
- 🛠️ **Zero Config** — Just run and go, no setup needed

## Installation

1. Clone or download this repo
2. Install dependencies:
```bash
npm install
```

3. Run:
```bash
node bin/ipfinder.js <ip>
```

Or create an alias for easier access:
```bash
# On Windows PowerShell
Set-Alias ipfinder "node D:\CLI\ipfinder\bin\ipfinder.js"

# On Mac/Linux bash
alias ipfinder="node /path/to/ipfinder/bin/ipfinder.js"
```

## Usage

### Lookup an IP
```bash
node bin/ipfinder.js 8.8.8.8
```

Output:
```
┌─────────────┬───────────────────────────────────────┐
│ Field       │ Value                                 │
├─────────────┼───────────────────────────────────────┤
│ IP          │ 8.8.8.8                               │
│ Country     │ United States                         │
│ City        │ Mountain View                         │
│ Region      │ California                            │
│ ISP         │ Google LLC                            │
│ Timezone    │ America/Los_Angeles                   │
│ Coordinates │ 37.4192, -122.0574                    │
└─────────────┴───────────────────────────────────────┘
```

### Lookup your own IP
```bash
node bin/ipfinder.js --my
```

### Resolve a domain
```bash
node bin/ipfinder.js google.com
```

Automatically resolves `google.com` to its IP and looks it up.

### JSON output
```bash
node bin/ipfinder.js 1.1.1.1 --json
```

Returns:
```json
{
  "ip": "1.1.1.1",
  "country": "Australia",
  "city": "Los Angeles",
  "region": "California",
  "isp": "Cloudflare Inc",
  "timezone": "America/Los_Angeles",
  "lat": "34.0522",
  "lon": "-118.2437"
}
```

### Skip cache
```bash
node bin/ipfinder.js 8.8.8.8 --nocache
```

Forces a fresh lookup even if cached.

## Options

| Flag | Description |
|------|-------------|
| `-m, --my` | Lookup your own IP address |
| `-j, --json` | Output result as JSON |
| `--nocache` | Skip cache, always fetch fresh data |

## How It Works

1. **Input validation** — Checks if input is a valid IP
2. **Domain resolution** — If domain provided, resolves to IP using DNS
3. **Cache check** — Looks for cached data (expires after 7 days)
4. **API fetch** — Primary API is `ip-api.com`, fallback is `ipinfo.io`
5. **Display** — Pretty-printed table or JSON output

## Cache

Lookups are cached locally in:
- **Windows**: `C:\Users\<YourUsername>\.ipfinder-cache\lookups.json`
- **Mac/Linux**: `~/.ipfinder-cache/lookups.json`

Cache expires after 7 days. Use `--nocache` to skip.

## APIs

- **Primary**: [ip-api.com](http://ip-api.com) — Free, fast, no auth needed
- **Fallback**: [ipinfo.io](https://ipinfo.io) — Reliable backup

Both are free and don't require API keys.

## Project Structure

```
ipfinder/
├── bin/
│   └── ipfinder.js           # Main CLI entry point
├── src/
│   ├── lookup.js             # Core lookup logic
│   ├── utils/
│   │   ├── network.js        # IP validation, domain resolution
│   │   └── output.js         # Table and JSON formatting
│   └── services/
│       ├── ipApi.js          # IP-API service
│       ├── ipInfo.js         # IPInfo fallback service
│       └── cache.js          # Local caching
├── package.json
└── README.md
```

## Dependencies

- **commander** — CLI argument parsing
- **chalk** — Colored terminal output
- **cli-table3** — Pretty table formatting
- **ora** — Loading spinners
- **axios** — HTTP requests

## Examples

```bash
# Google DNS
node bin/ipfinder.js 8.8.8.8

# Cloudflare DNS
node bin/ipfinder.js 1.1.1.1

# Your ISP
node bin/ipfinder.js --my

# GitHub
node bin/ipfinder.js github.com

# JSON for parsing
node bin/ipfinder.js 1.1.1.1 --json > result.json

# Fresh lookup (no cache)
node bin/ipfinder.js 8.8.8.8 --nocache
```

## Troubleshooting

### Module not found error
Make sure you're in the `ipfinder` directory and `node_modules` is installed:
```bash
npm install
```

### API fails
Both APIs might be down or rate-limited. Try again in a few seconds or use `--nocache`.

### Wrong path on Windows
Use backslashes or forward slashes consistently. This works:
```bash
node bin\ipfinder.js 8.8.8.8
node bin/ipfinder.js 8.8.8.8
```

## License

MIT — Free to use and modify.

## Quick Start

```bash
cd ipfinder
npm install
node bin/ipfinder.js --my
```

Done! You're ready to lookup IPs.