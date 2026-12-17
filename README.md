# AI Code Assistant (`AI-15`)

> **Viết mã, tìm lỗi và phát triển ứng dụng.** — Dành cho **Lập trình viên** | Phân nhóm: **Tiềm năng** | Danh mục: `Popular, Development`

Viết mã, tìm lỗi và phát triển ứng dụng.

---

## Khi nào sử dụng (When to Use)

- Người dùng cần **viết mã, phát triển tính năng hoặc xây dựng ứng dụng** mới từ yêu cầu nghiệp vụ.
- Cần **tìm lỗi và sửa lỗi tận gốc (Root-Cause Debugging)** từ stack trace, log hoặc hành vi sai lệch.
- Cần viết **Unit Test / Integration Test** để đảm bảo độ phủ các trường hợp biên (edge cases).
- Cần **rà soát bảo mật (OWASP Top 10)**, tối ưu hiệu năng (N+1 query, memory leak, độ phức tạp thuật toán) hoặc **tái cấu trúc (Refactoring)** mã nguồn cũ.
- Không kích hoạt cho các câu hỏi lý thuyết thuần túy không liên quan đến thiết kế, triển khai, kiểm thử hoặc sửa mã.

## Quy trình thực hiện (Workflow)

1. **Thiết kế theo đặc tả (Spec-First Design)**
2. **Viết mã sạch theo mô-đun (Clean Modular Implementation)**
3. **Gỡ lỗi tận gốc (Root-Cause Debugging — khi xử lý bug)**
4. **Kiểm thử tự động (Unit & Integration Testing)**
5. **Rà soát bảo mật OWASP & Hiệu năng (Security & Performance Review)**

## Tài liệu bên trong

- [skills/ai-code-assistant/SKILL.md](./skills/ai-code-assistant/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-code-assistant/references/templates.md](./skills/ai-code-assistant/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-code-assistant.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-code-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-code-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-code-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-code-assistant/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
