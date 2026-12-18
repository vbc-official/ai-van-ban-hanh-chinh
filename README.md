# AI Văn Bản Hành Chính

> **Mô tả:** Soạn công văn, quyết định và biên bản
> **Đối tượng:** Nhân viên hành chính | **Nhóm:** Việt Nam | **Danh mục:** `Documents, Made for Vietnam`

Soạn công văn, quyết định và biên bản.

---

## Khi nào sử dụng

- Cần soạn thảo **Công văn** (đề nghị, hướng dẫn, trả lời, phúc đáp, đôn đốc).
- Cần soạn thảo **Quyết định** (ban hành quy chế, bổ nhiệm, khen thưởng, kỷ luật, thành lập hội đồng/tổ công tác).
- Cần soạn thảo **Thông báo** (lịch nghỉ lễ, thay đổi nhân sự, kết luận cuộc họp, quy định nội bộ).
- Cần soạn thảo **Tờ trình** (xin chủ trương, phê duyệt ngân sách, đề xuất phương án).
- Cần soạn thảo **Biên bản cuộc họp / Biên bản bàn giao / Biên bản làm việc**.

## Quy trình thực hiện

1. **Xác định đúng tên loại văn bản & Ký hiệu viết tắt**:
2. **Thiết lập phần đầu (Header) chuẩn NĐ 30/2020/NĐ-CP**:
3. **Soạn phần nội dung theo văn phong hành chính**:
4. **Hoàn thiện phần cuối (Footer)**:
5. **Ghi chú kỹ thuật trình bày (Font & Lề trang)**:

## Tài liệu bên trong

- [skills/ai-van-ban-hanh-chinh/SKILL.md](./skills/ai-van-ban-hanh-chinh/SKILL.md) - Tài liệu hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và tiêu chuẩn kiểm tra.
- [skills/ai-van-ban-hanh-chinh/references/templates.md](./skills/ai-van-ban-hanh-chinh/references/templates.md) - Biểu mẫu và ví dụ thực tế sẵn sàng áp dụng.

---

## Hướng dẫn cài đặt

```bash
git clone https://github.com/vbc-official/ai-van-ban-hanh-chinh.git
```

### Antigravity (Dạng Plugin)
Chép thư mục `ai-van-ban-hanh-chinh/` vào thư mục plugins:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-van-ban-hanh-chinh\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-van-ban-hanh-chinh/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Dạng Skill độc lập)
Chép thư mục `skills/ai-van-ban-hanh-chinh/` vào `~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án của bạn.

---

## Chức năng Cốt lõi

1. **Thực thi AI có cấu trúc:** Nạp toàn bộ quy trình vận hành trong `skills/ai-van-ban-hanh-chinh/SKILL.md` và biểu mẫu chuẩn tại `skills/ai-van-ban-hanh-chinh/references/templates.md`.
2. **Kiểm tra dữ liệu đầu vào:** Xác thực các trường ngữ cảnh bắt buộc (`goal`, `context`, `audience`, `outputFormat`) trước khi thực thi.

### Câu lệnh mẫu
- *"Cần soạn thảo Công văn (đề nghị, hướng dẫn, trả lời, phúc đáp, đôn đốc)"*
- *"Cần soạn thảo Quyết định (ban hành quy chế, bổ nhiệm, khen thưởng, kỷ luật, thành lập hội đồng/tổ công tác)"*
- *"Cần soạn thảo Thông báo (lịch nghỉ lễ, thay đổi nhân sự, kết luận cuộc họp, quy định nội bộ)"*

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Bản quyền (c) 2026 Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC).
Xuất bản bởi [Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC)](https://github.com/vbc-official).
