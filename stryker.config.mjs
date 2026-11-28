export default {
  mutate: ["src/reminder-rules.ts"],
  testRunner: "command",
  commandRunner: { command: "npm test" },
  coverageAnalysis: "off",
  concurrency: 2,
  reporters: ["clear-text", "progress", "html"],
};
