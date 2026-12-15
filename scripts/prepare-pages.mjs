import {copyFileSync,mkdirSync,readFileSync,writeFileSync} from "node:fs";
import assert from "node:assert/strict";

assert.equal(process.env.DEMO_LEGACY_PAGES,"1","The Pages entry is prepared only for the existing GitHub project path.");
const html=readFileSync("dist/index.html","utf8");
assert(html.includes("/NatureWISE-demo/assets/"),"Build the GitHub project path first.");
mkdirSync("dist/atlas",{recursive:true});
copyFileSync("dist/index.html","dist/atlas/index.html");
const redirect=readFileSync("recovery.html","utf8");
const destination="https://rmp2693-arch.github.io/NatureWISE-demo/atlas/";
assert(redirect.includes('http-equiv="refresh"') && redirect.includes(destination));
assert(redirect.includes('id="demonstration"') && redirect.includes("window.location.replace"));
writeFileSync("dist/index.html",redirect);
console.log("Prepared the canonical Atlas and its matching public front-door redirect.");
