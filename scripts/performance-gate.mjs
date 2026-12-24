/** Evaluate measured Lighthouse reports. No metric substitution or score normalization. */
import {readFile} from "node:fs/promises";
const path=process.argv[2]||"lighthouse-cover.json";
const minimum=Number(process.env.LIGHTHOUSE_MIN_PERFORMANCE??96);
if(!Number.isFinite(minimum)||minimum<0||minimum>100)throw Error("Invalid LIGHTHOUSE_MIN_PERFORMANCE");
const report=JSON.parse(await readFile(path,"utf8"));
if(report.runtimeError||typeof report.categories?.performance?.score!=="number")throw Error("No valid Lighthouse performance result");
const score=report.categories.performance.score*100;
const metrics=Object.fromEntries(["first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index","total-byte-weight"].map(key=>[key,report.audits?.[key]?.numericValue??null]));
console.log(JSON.stringify({score,minimum,passed:score>=minimum,metrics},null,2));
if(score<minimum){console.error("Performance target not met");process.exitCode=1}
