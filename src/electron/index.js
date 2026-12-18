const { shell } = require("electron");

// cordova-electron 3.x passes exec's args array wrapped in another array
// ([[url]]); 4.0.0 removed that wrapper and passes it as is ([url]).
function open(args) {
  const [url] = Array.isArray(args[0]) ? args[0] : args;
  if (!["https:", "http:"].includes(new URL(url).protocol))
    throw "Url is not valid, needs to include http or https protocol";
  shell.openExternal(url);
}

module.exports = {
  open,
};
