const _ = require("lodash");
const pkg = require("./package.json");

console.log("Project name :", pkg.name);
console.log("Version      :", pkg.version);
console.log("Author       :", pkg.author);

const scores = [85, 90, 78, 92];
console.log("\nScores       :", scores);
console.log("Total        :", _.sum(scores));
console.log("Average      :", _.mean(scores));
console.log("Highest      :", _.max(scores));
console.log("Title case   :", _.startCase("hello node js project"));
