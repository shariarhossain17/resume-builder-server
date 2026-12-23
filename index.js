require("./src/config/nodeCompat"); // must stay first
require("dotenv").config();

const app = require("./src/app");
const { connectDB } = require("./src/config/db");

const port = process.env.PORT || 5000;

connectDB().catch(console.dir);

app.listen(port, () => {
  console.log("Listening to port", port);
});
