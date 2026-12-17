#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-code-assistant",
  "title": "AI Code Assistant - Write code, debug issues, and build applications | Viết mã, tìm lỗi và phát triển ứng dụng",
  "description": "Write code, debug issues, and build applications. Viết mã, tìm lỗi và phát triển ứng dụng. Target: Developers / Lập trình viên.",
  "prompts": [
    "Người dùng cần viết mã, phát triển tính năng hoặc xây dựng ứng dụng mới từ yêu cầu nghiệp vụ",
    "Cần tìm lỗi và sửa lỗi tận gốc (Root-Cause Debugging) từ stack trace, log hoặc hành vi sai lệch",
    "Cần viết Unit Test / Integration Test để đảm bảo độ phủ các trường hợp biên (edge cases)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
