// Newer Node versions removed SlowBuffer, but jsonwebtoken's dependency
// buffer-equal-constant-time still needs it. Must run before jsonwebtoken loads.
const buffer = require("buffer");
if (!buffer.SlowBuffer) buffer.SlowBuffer = buffer.Buffer;
