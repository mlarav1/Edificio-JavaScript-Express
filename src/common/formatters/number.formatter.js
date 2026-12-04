'use strict';

function roundToTwoDecimals(value) {
  return Math.round(Number(value) * 100) / 100;
}

module.exports = {
  roundToTwoDecimals,
};
