'use strict';
const assert = require('node:assert/strict');
const {formatRateLimits} = require('./agent.cjs');

function displayedCredits(availableCount) {
  const response = {
    planType: 'plus',
    rateLimits: {limitId: 'codex', planType: 'plus', primary: {windowDurationMins: 300, usedPercent: 20}},
    rateLimitResetCredits: {
      availableCount,
      credits: [{status: 'available', resetType: 'codexRateLimits', expiresAt: 1893456000}]
    }
  };
  return formatRateLimits(response).title;
}

for (const missing of [null, undefined, '', 'invalid'])
  assert.match(displayedCredits(missing), /重置卡：1 张可用/);
assert.match(displayedCredits(0), /重置卡：0 张可用/);
assert.match(displayedCredits(2), /重置卡：2 张可用/);
assert.match(displayedCredits('2'), /重置卡：2 张可用/);
console.log('Credit-count checks passed');
