const jwt = require("jsonwebtoken");

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || "resume-builder-f6311";
const CERTS_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

let certs = {};
let certsExpireAt = 0;

// Google rotates these public certificates, so cache them only as long as allowed
const getCerts = async () => {
  if (Date.now() < certsExpireAt) return certs;
  const response = await fetch(CERTS_URL);
  if (!response.ok) {
    throw new Error(`Could not load Firebase certificates: ${response.status}`);
  }
  const maxAge = /max-age=(\d+)/.exec(response.headers.get("cache-control"));
  certs = await response.json();
  certsExpireAt = Date.now() + (maxAge ? Number(maxAge[1]) : 300) * 1000;
  return certs;
};

// Allows the request only if it carries a valid Firebase ID token
// belonging to the email in the URL
const verifyFirebaseUser = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).send({ message: "unAuthorize access" });
  }

  let publicCerts;
  try {
    publicCerts = await getCerts();
  } catch (error) {
    console.error(error);
    return res.status(503).send({ message: "could not verify login" });
  }

  try {
    const kid = jwt.decode(token, { complete: true })?.header?.kid;
    if (!kid || !Object.hasOwn(publicCerts, kid)) {
      throw new Error("unknown signing key");
    }
    const user = jwt.verify(token, publicCerts[kid], {
      algorithms: ["RS256"],
      audience: PROJECT_ID,
      issuer: `https://securetoken.google.com/${PROJECT_ID}`,
    });
    if (!user.sub || !user.email || user.email !== req.params.email) {
      throw new Error("token does not belong to this email");
    }
  } catch (error) {
    return res.status(403).send({ message: "forbidden access" });
  }
  next();
};

module.exports = verifyFirebaseUser;
