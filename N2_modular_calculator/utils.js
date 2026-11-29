function isValidNumber(value) {
  if (typeof value !== "string" || value.trim() === "") {
    return false;
  }

  const number = Number(value);
  return Number.isFinite(number);
}

function formatResult(a, symbol, b, result) {
  return `${a} ${symbol} ${b} = ${result}`;
}

module.exports = { isValidNumber, formatResult };
