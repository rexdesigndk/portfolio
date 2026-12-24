import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {homepage} from "./src/homepage.mjs";
mkdirSync("dist",{recursive:true});
writeFileSync("dist/index.html",homepage(true,readFileSync('src/style.css','utf8'),readFileSync('src/navigation.js','utf8')));

