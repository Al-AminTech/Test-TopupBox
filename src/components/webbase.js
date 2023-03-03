let origin = window.origin;
console.log(origin);
var WEB_BASE_URL = "";
if (origin === "http://localhost:3000") {
  WEB_BASE_URL = origin;
} else {
  WEB_BASE_URL = origin + "/api";
}

module.exports = { WEB_BASE_URL };

