'use strict';

// Allow room for different entrances of the same building, then decay by distance.
function score(metres) {
  return Math.round(1000 * Math.exp(-Math.max(0, metres - 25) / 130));
}
