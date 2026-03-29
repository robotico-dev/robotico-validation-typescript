import { Bench } from "tinybench";
import { validateWithRules } from "../dist/index.js";

const rules = [
  (n) => (n > 0 ? null : [{ path: "", message: "m", code: "x" }]),
  (n) => (n < 100 ? null : [{ path: "", message: "m", code: "y" }]),
];

const bench = new Bench({ time: 400 });
bench.add("validateWithRules (valid path)", () => {
  validateWithRules(42, rules);
});

await bench.run();
console.table(bench.table());
