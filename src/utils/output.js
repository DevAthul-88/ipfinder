const Table = require("cli-table3");
const chalk = require("chalk").default;

function printTable(data, ip) {
  const table = new Table({
    head: [chalk.cyan.bold("Field"), chalk.cyan.bold("Value")],
    style: {
      head: [],
      border: ["grey"],
      compact: false,
    },
    wordWrap: true,
    colWidths: [18, 55],
  });

  const rows = [
    [chalk.yellow("IP"), chalk.bold(data.ip || ip)],
    [chalk.yellow("Country"), data.country || "Unknown"],
    [chalk.yellow("City"), data.city || "Unknown"],
    [chalk.yellow("Region"), data.region || data.state || "Unknown"],
    [chalk.yellow("ISP"), data.isp || "Unknown"],
    [chalk.yellow("Timezone"), data.timezone || "Unknown"],
    [chalk.yellow("Coordinates"), `${data.lat || "?"}, ${data.lon || "?"}`],
  ];

  rows.forEach(row => table.push(row));

  console.log(table.toString());
  console.log();
}

function printJson(data) {
  console.log(JSON.stringify(data, null, 2));
  console.log();
}

function printError(message) {
  console.error(chalk.red(`❌ ${message}`));
  console.log();
}

function printSuccess(message) {
  console.log(chalk.green(`✓ ${message}`));
}

function printInfo(message) {
  console.log(chalk.blue(`ℹ ${message}`));
}

module.exports = { 
  printTable, 
  printJson, 
  printError, 
  printSuccess, 
  printInfo 
};