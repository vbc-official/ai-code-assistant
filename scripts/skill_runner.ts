import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
