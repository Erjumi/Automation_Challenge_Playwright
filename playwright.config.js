module.exports = {
  //Set the maximun allowed time for the script to complete
  timeout: 240000, // 4 minutes
  use: {
    headless: false,
    browserName: 'chromium',
    channel: 'msedge', // use Microsoft Edge
    viewport: { width: 1280, height: 720 },
  },
};