// Defaults are the public demo values shown on the SauceDemo login page.
module.exports = {
  baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
  username: process.env.SAUCE_USER || 'standard_user',
  password: process.env.SAUCE_PASSWORD || 'secret_sauce',
};
