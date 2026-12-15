import {copyFileSync,mkdirSync,readFileSync} from "node:fs";
import assert from "node:assert/strict";

assert.equal(process.env.DEMO_LEGACY_PAGES,"1","The Pages entry is prepared only for the existing GitHub project path.");
const html=readFileSync("dist/index.html","utf8");
assert(html.includes("/NatureWISE-demo/assets/"),"Build the GitHub project path first.");
mkdirSync("dist/atlas",{recursive:true});
copyFileSync("dist/index.html","dist/atlas/index.html");
console.log("Prepared the Scientific Atlas canonical entry; existing entry retained.");
