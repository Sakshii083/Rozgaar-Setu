const JWT_SECRET = process.env.JWT_SECRET || "rozgaarsetu_secret_key";

module.exports = {
  JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
};
