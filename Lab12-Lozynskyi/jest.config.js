const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  testEnvironment: "node",
  // Тести лежать у папці tests/, а код — у src/
  roots: ["<rootDir>/tests"],
  transform: {
    // ігноруємо лише попередження TS151002 про "hybrid module kind" (NodeNext),
    // решту діагностики (помилки типів) ts-jest показує як і раніше
    "^.+\\.tsx?$": ["ts-jest", { diagnostics: { ignoreCodes: [151002] } }],
  },
};
