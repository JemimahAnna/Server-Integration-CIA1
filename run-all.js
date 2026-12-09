
const { execSync } = require("child_process");

const files = [
    "q1-json-object.js",
    "q2-access-properties.js",
    "q3-json-parse.js",
    "q4-json-stringify.js",
    "q6-fetch-name.js",
    "q7-fetch-phone.js",
    "q8-multiple-users.js",
    "q9-company-details.js",
    "q10-error-handling.js"
];

for (const file of files) {
    console.log("\n========== " + file + " ==========");

    try {
        execSync("node " + file, { stdio: "inherit" });
    } catch (error) {
        console.log("Error running " + file);
    }
}

console.log("\nQ5 is saved separately as q5-student.xml");
console.log("\nAll programs executed!");
