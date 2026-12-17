# AI Code Assistant

> **EN:** Write code, debug issues, and build applications | **VI:** Viết mã, tìm lỗi và phát triển ứng dụng
> **Target Users / Đối tượng:** Developers / Lập trình viên | **Group:** Tiềm năng | **Categories:** `Popular, Development`

Write code, debug issues, and build applications. Viết mã, tìm lỗi và phát triển ứng dụng.

---

## When to Use / Khi nào sử dụng

- Người dùng cần **viết mã, phát triển tính năng hoặc xây dựng ứng dụng** mới từ yêu cầu nghiệp vụ.
- Cần **tìm lỗi và sửa lỗi tận gốc (Root-Cause Debugging)** từ stack trace, log hoặc hành vi sai lệch.
- Cần viết **Unit Test / Integration Test** để đảm bảo độ phủ các trường hợp biên (edge cases).
- Cần **rà soát bảo mật (OWASP Top 10)**, tối ưu hiệu năng (N+1 query, memory leak, độ phức tạp thuật toán) hoặc **tái cấu trúc (Refactoring)** mã nguồn cũ.
- Không kích hoạt cho các câu hỏi lý thuyết thuần túy không liên quan đến thiết kế, triển khai, kiểm thử hoặc sửa mã.

## Workflow / Quy trình thực hiện

1. **Thiết kế theo đặc tả (Spec-First Design)**
2. **Viết mã sạch theo mô-đun (Clean Modular Implementation)**
3. **Gỡ lỗi tận gốc (Root-Cause Debugging - khi xử lý bug)**
4. **Kiểm thử tự động (Unit & Integration Testing)**
5. **Rà soát bảo mật OWASP & Hiệu năng (Security & Performance Review)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-code-assistant/SKILL.md](./skills/ai-code-assistant/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-code-assistant/references/templates.md](./skills/ai-code-assistant/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-code-assistant.git
```

### Antigravity (Plugin)
Copy `ai-code-assistant/` into your plugins directory / Chép thư mục `ai-code-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-code-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-code-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-code-assistant/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-code-assistant/SKILL.md` and bilingual templates in `skills/ai-code-assistant/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng cần viết mã, phát triển tính năng hoặc xây dựng ứng dụng mới từ yêu cầu nghiệp vụ"*
- *"Cần tìm lỗi và sửa lỗi tận gốc (Root-Cause Debugging) từ stack trace, log hoặc hành vi sai lệch"*
- *"Cần viết Unit Test / Integration Test để đảm bảo độ phủ các trường hợp biên (edge cases)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
