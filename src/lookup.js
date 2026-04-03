const ora = require("ora").default;
const chalk = require("chalk").default;
const { isIP, resolveDomain } = require("./utils/network");
const { printTable, printJson } = require("./utils/output");
const { fetchFromIpApi } = require("./services/ipApi");
const { fetchFromIpInfo } = require("./services/ipInfo");
const { getCachedIP, saveIP } = require("./services/cache");

async function lookupIP(input, options) {
  let spinner = ora({
    text: chalk.cyan("Processing..."),
    color: "cyan",
  }).start();

  try {
    let ip;

    // Determine IP from input or --my flag
    if (options.my) {
      spinner.text = chalk.cyan("Fetching your IP...");
      try {
        const data = await fetchFromIpApi(null);
        ip = data.ip;
        spinner.succeed(chalk.green(`✓ Your IP: ${chalk.bold(ip)}`));
      } catch {
        try {
          const data = await fetchFromIpInfo(null);
          ip = data.ip;
          spinner.succeed(chalk.green(`✓ Your IP: ${chalk.bold(ip)}`));
        } catch {
          throw new Error("Could not fetch your IP");
        }
      }
      // Start new spinner for next phase
      spinner = ora({
        text: chalk.cyan("Fetching geolocation data..."),
        color: "cyan",
      }).start();
    } else if (!input) {
      throw new Error("Provide an IP/domain or use --my flag");
    } else if (isIP(input)) {
      ip = input;
    } else {
      // Domain resolution
      spinner.text = chalk.cyan(`Resolving domain ${chalk.bold(input)}...`);
      ip = await resolveDomain(input);
      spinner.succeed(chalk.green(`✓ Domain resolved to ${chalk.bold(ip)}`));
      // Start new spinner for next phase
      spinner = ora({
        text: chalk.cyan("Fetching geolocation data..."),
        color: "cyan",
      }).start();
    }

    // Check cache
    const cached = await getCachedIP(ip);
    if (cached && !options.nocache) {
      spinner.succeed(chalk.green(`✓ Loaded from cache`));
      console.log();

      if (options.json) {
        printJson(cached);
      } else {
        printTable(cached, ip);
      }
      return;
    }

    // Fetch from APIs
    spinner.text = chalk.cyan("Fetching geolocation data...");
    let data;
    let source = "ip-api";

    try {
      data = await fetchFromIpApi(ip);
    } catch (err) {
      spinner.text = chalk.yellow("Primary API failed, trying fallback...");
      try {
        data = await fetchFromIpInfo(ip);
        source = "ipinfo.io";
      } catch (fallbackErr) {
        throw new Error("All geolocation APIs failed. Try again later.");
      }
    }

    // Save to cache
    if (!options.nocache) {
      await saveIP(ip, data);
    }

    spinner.succeed(chalk.green(`✓ Data fetched from ${source}`));
    console.log();

    if (options.json) {
      printJson(data);
    } else {
      printTable(data, ip);
    }

  } catch (err) {
    spinner.fail(chalk.red("✗ Error"));
    console.log();
    console.error(chalk.red(`❌ ${err.message}`));
    console.log();
    process.exit(1);
  }
}

module.exports = { lookupIP };