const path = require('path');

module.exports = {
  browserOptions: {
    headless: false, // Visible browser mode so the user can watch every action
    slowMo: 100,
    args: ['--start-maximized'],
  },
  contextOptions: {
    viewport: null, // Uses the maximized window size
  },
  paths: {
    artifactsDir: path.join(__dirname, 'artifacts'),
    userDataDir: path.join(__dirname, '.browser-profile'),
    progressFile: path.join(__dirname, 'testpad-progress.json'),
  },
};
