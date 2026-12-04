#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const config = require('./config');

(async () => {
  try {
    const accountFile = path.resolve(config.ACCOUNT_FILE || './account.txt');

    let hasCookie = false;
    if (fs.existsSync(accountFile)) {
      const cookieContent = fs.readFileSync(accountFile, 'utf8');
      hasCookie = cookieContent.split('\n').some(line => line.includes('sessionid'));
    }

    const envEmail = process.env.ACCOUNT_EMAIL;
    const envPass = process.env.ACCOUNT_PASSWORD;
    const configEmail = config.ACCOUNT_EMAIL;
    const configPass = config.ACCOUNT_PASSWORD;

    const hasCreds = (!!envEmail && !!envPass) || (!!configEmail && !!configPass);

    if (!hasCookie && !hasCreds) {
      console.error('\nERROR: No valid Instagram cookies found and no credentials configured.');
      console.error(' - Ensure your account.txt contains Netscape-format cookies including a "sessionid" entry.');
      console.error(' - OR set ACCOUNT_EMAIL and ACCOUNT_PASSWORD as environment variables or in config/default.json.');
      console.error('\nExamples:');
      console.error('  $ export ACCOUNT_EMAIL="you@example.com"');
      console.error('  $ export ACCOUNT_PASSWORD="yourpassword"');
      console.error('  $ node start-safe.js');
      console.error('\nOr add a Netscape-format cookie file at', accountFile, '\n');
      process.exit(1);
    }

    // Passed checks — start the bot
    require('./index');
  } catch (err) {
    console.error('Startup failed:', err && err.stack ? err.stack : err);
    process.exit(1);
  }
})();
