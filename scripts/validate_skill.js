#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-van-ban-hanh-chinh",
  "title": "AI Văn Bản Hành Chính - Draft official Vietnamese administrative documents (Decree 30) | Soạn công văn, quyết định và biên bản",
  "description": "Draft official Vietnamese administrative documents (Decree 30). Soạn công văn, quyết định và biên bản. Target: Admin Staff / Nhân viên hành chính.",
  "prompts": [
    "Cần soạn thảo Công văn (đề nghị, hướng dẫn, trả lời, phúc đáp, đôn đốc)",
    "Cần soạn thảo Quyết định (ban hành quy chế, bổ nhiệm, khen thưởng, kỷ luật, thành lập hội đồng/tổ công tác)",
    "Cần soạn thảo Thông báo (lịch nghỉ lễ, thay đổi nhân sự, kết luận cuộc họp, quy định nội bộ)"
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
