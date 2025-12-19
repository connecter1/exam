const TOKEN_EXPIRY_HOURS = 24;

const generateToken = (payload) => {
  const tokenData = JSON.stringify({ ...payload, timestamp: Date.now() });
  return Buffer.from(tokenData, "utf8").toString("base64");
};

const verifyToken = (token) => {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf8");
    const data = JSON.parse(decoded);

    const expiryMs = TOKEN_EXPIRY_HOURS * 60 * 60 * 1000;
    if (Date.now() - data.timestamp > expiryMs) {
      throw new Error("token expired");
    }

    return data;
  } catch {
    throw new Error("invalid token");
  }
};

export default { generateToken, verifyToken };