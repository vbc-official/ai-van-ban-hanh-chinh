# AI Văn Bản Hành Chính

> **EN:** Draft official Vietnamese administrative documents (Decree 30) | **VI:** Soạn công văn, quyết định và biên bản
> **Target Users / Đối tượng:** Admin Staff / Nhân viên hành chính | **Group:** Việt Nam | **Categories:** `Documents, Made for Vietnam`

Draft official Vietnamese administrative documents (Decree 30). Soạn công văn, quyết định và biên bản.

---

## When to Use / Khi nào sử dụng

- Cần soạn thảo **Công văn** (đề nghị, hướng dẫn, trả lời, phúc đáp, đôn đốc).
- Cần soạn thảo **Quyết định** (ban hành quy chế, bổ nhiệm, khen thưởng, kỷ luật, thành lập hội đồng/tổ công tác).
- Cần soạn thảo **Thông báo** (lịch nghỉ lễ, thay đổi nhân sự, kết luận cuộc họp, quy định nội bộ).
- Cần soạn thảo **Tờ trình** (xin chủ trương, phê duyệt ngân sách, đề xuất phương án).
- Cần soạn thảo **Biên bản cuộc họp / Biên bản bàn giao / Biên bản làm việc**.

## Workflow / Quy trình thực hiện

1. **Xác định đúng tên loại văn bản & Ký hiệu viết tắt**:
2. **Thiết lập phần đầu (Header) chuẩn NĐ 30/2020/NĐ-CP**:
3. **Soạn phần nội dung theo văn phong hành chính**:
4. **Hoàn thiện phần cuối (Footer)**:
5. **Ghi chú kỹ thuật trình bày (Font & Lề trang)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-van-ban-hanh-chinh/SKILL.md](./skills/ai-van-ban-hanh-chinh/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-van-ban-hanh-chinh/references/templates.md](./skills/ai-van-ban-hanh-chinh/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-van-ban-hanh-chinh.git
```

### Antigravity (Plugin)
Copy `ai-van-ban-hanh-chinh/` into your plugins directory / Chép thư mục `ai-van-ban-hanh-chinh/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-van-ban-hanh-chinh\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-van-ban-hanh-chinh/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-van-ban-hanh-chinh/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-van-ban-hanh-chinh/SKILL.md` and bilingual templates in `skills/ai-van-ban-hanh-chinh/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần soạn thảo Công văn (đề nghị, hướng dẫn, trả lời, phúc đáp, đôn đốc)"*
- *"Cần soạn thảo Quyết định (ban hành quy chế, bổ nhiệm, khen thưởng, kỷ luật, thành lập hội đồng/tổ công tác)"*
- *"Cần soạn thảo Thông báo (lịch nghỉ lễ, thay đổi nhân sự, kết luận cuộc họp, quy định nội bộ)"*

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
