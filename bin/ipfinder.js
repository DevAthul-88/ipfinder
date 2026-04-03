#!/usr/bin/env node

const { program } = require("commander");
const chalk = require("chalk").default;
const { lookupIP } = require("../src/lookup");
const { printError } = require("../src/utils/output");

const pkg = require("../package.json");

program
  .name("ipfinder")
  .description(chalk.cyan.bold("⚡ Fast IP geolocation lookup from CLI"))
  .version(pkg.version);

program
  .argument("[input]", "IP address or domain")
  .option("-m, --my", "Lookup your own IP")
  .option("-j, --json", "Output as JSON")
  .option("--nocache", "Disable caching")
  .action(async (input, options) => {
    try {
      await lookupIP(input, options);
    } catch (err) {
      printError(err.message);
      process.exit(1);
    }
  });

program.on("--help", () => {
  console.log();
  console.log(chalk.dim("Examples:"));
  console.log(chalk.dim("  $ ipfinder 8.8.8.8"));
  console.log(chalk.dim("  $ ipfinder --my"));
  console.log(chalk.dim("  $ ipfinder google.com"));
  console.log(chalk.dim("  $ ipfinder 1.1.1.1 --json"));
  console.log();
});

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}