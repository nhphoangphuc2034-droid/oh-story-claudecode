#!/usr/bin/env node
"use strict"

// Generate OpenCode 2.x agents (native `permissions:` rule list), slash
// commands, and AGENTS.md.tmpl from the canonical Claude templates at deploy
// time. Zero third-party dependencies; works inside standalone story-setup installs.

import fs from "node:fs"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import { SAFE_NAME_RE, isMainModule, parseCapabilityList, publishFiles } from "./agent-gen-utils.mjs"

export { publishFiles }

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url))
const DEFAULT_AGENTS_SOURCE = path.resolve(SCRIPT_DIR, "../references/templates/agents")
const DEFAULT_CLAUDE_TMPL = path.resolve(SCRIPT_DIR, "../references/templates/CLAUDE.md.tmpl")
const DEFAULT_OPENCODE_AGENTS_TMPL = path.resolve(SCRIPT_DIR, "../references/opencode/AGENTS.md.tmpl")

// agent 正文里表达 shell 步骤的写法：「执行 / 运行 / 跑 `<命令>`」。
const BODY_COMMAND_RE = /(?:执行|运行|跑|chạy|thực thi|thực hiện|run|Run) `([^`]+)`/g
const BODY_DELEGATION_RE = /(调用方|父流程|主会话|用户|由.{0,6}提示|bên gọi|phiên chính|phiên cha|luồng cha|người dùng|do .{0,24}(nhắc|gợi ý|giao))/
const WRITE_GUARD_RE = /story_hook_cli\.js\s+([a-z][a-z0-9-]*-guard)\b/
const WRITE_HOOK_MATCHER_RE = /^\s*-?\s*matcher:\s*["']?([^"'\n]*)/gm

const TOOL_PERMISSIONS = [
  ["read", new Set(["Read"])],
  ["glob", new Set(["Glob"])],
  ["grep", new Set(["Grep"])],
  ["edit", new Set(["Write", "Edit"])],
  ["shell", new Set(["Bash"])],
]
const SUPPORTED_TOOLS = new Set(["Read", "Glob", "Grep", "Write", "Edit", "Bash"])

const WRITE_GUARD_EDIT_RESOURCES = {
  "analysis-input-guard": [
    "_analysis_cache/输入-RAW-*.md",
    "*/_analysis_cache/输入-RAW-*.md",
    "_analysis_cache/输入-REUSE-*.md",
    "*/_analysis_cache/输入-REUSE-*.md",
  ],
}

export const COMMANDS = [
  ["browser-cdp", "Điều khiển trình duyệt. Điều khiển Chrome qua giao thức CDP, tái dùng trạng thái đăng nhập sẵn có, thực hiện thao tác tự động trên trình duyệt.", "Hãy dùng skill browser-cdp, giúp tôi thực hiện thao tác tự động qua giao thức CDP của trình duyệt, như lấy dữ liệu hoặc điều khiển trình duyệt."],
  ["story-cover", "Sinh ảnh bìa tiểu thuyết mạng. Phân tích tên sách và đề tài, sinh ảnh bìa chuyên nghiệp.", "Hãy dùng skill story-cover, giúp tôi phân tích và sinh ảnh bìa tiểu thuyết mạng."],
  ["story-deslop", "Khử mùi AI cho tiểu thuyết mạng. Phát hiện và loại bỏ dấu vết viết AI trong văn bản, để chữ nghĩa trở về tự nhiên.", "Hãy dùng skill story-deslop, giúp tôi phát hiện và loại bỏ dấu vết viết AI trong văn bản."],
  ["story-import", "Nhập ngược tiểu thuyết đã có. Phân tích ngược tiểu thuyết đã viết thành cấu trúc thư mục dự án chuẩn.", "Hãy dùng skill story-import, giúp tôi nhập tiểu thuyết đã có của mình thành cấu trúc dự án viết chuẩn."],
  ["story-long-analyze", "Phân tích tiểu thuyết mạng dài. Phân tích sâu ba chương vàng, thiết lập nhân vật, điểm sảng khoái và nhịp điệu của tiểu thuyết dài ăn khách.", "Hãy dùng skill story-long-analyze, giúp tôi phân tích tiểu thuyết dài."],
  ["story-long-scan", "Quét bảng tiểu thuyết mạng dài. Phân tích dữ liệu bảng xếp hạng của Qidian, Fanqie, Jinjiang, Qimao và các nền tảng khác, chưng cất xu hướng thị trường.", "Hãy dùng skill story-long-scan, giúp tôi quét và phân tích dữ liệu bảng xếp hạng tiểu thuyết mạng dài."],
  ["story-long-write", "Viết tiểu thuyết mạng dài. Từ đại cương đến chính văn, hỗ trợ sáng tác tiểu thuyết mạng dài kỳ.", "Hãy dùng skill story-long-write, giúp tôi tiến hành viết tiểu thuyết mạng dài."],
  ["story-publish", "Sắp xếp tư liệu xuất bản tiểu thuyết Fanqie, đối chiếu nguồn, điều kiện áp dụng và các trường chờ xác nhận.", "Hãy dùng skill story-publish, chuẩn bị tư liệu sách trên nền tảng xuất bản và đối chiếu căn cứ thích ứng hiện tại."],
  ["story-review", "Thẩm bản thảo đối kháng đa góc nhìn. Dùng nhiều Agent thẩm tác phẩm theo nhiều chiều.", "Hãy dùng skill story-review, giúp tôi thẩm tác phẩm theo nhiều góc nhìn."],
  ["story-setup", "Triển khai và kiểm tra môi trường viết tiểu thuyết mạng. Triển khai hạ tầng hooks, rules, agents, chỉ dẫn dự án; truyền check thì chỉ kiểm tra không thay đổi.", "Hãy dùng skill story-setup để xử lý hạ tầng của hộp công cụ viết tiểu thuyết mạng: không có tham số thì triển khai, tham số là `check` thì chỉ kiểm tra và báo cáo."],
  ["story-short-analyze", "Phân tích tiểu thuyết mạng ngắn. Phân tích hạt nhân câu chuyện, cấu trúc, tuyến cảm xúc và thiết kế đảo ngược của truyện ngắn ăn khách.", "Hãy dùng skill story-short-analyze, giúp tôi phân tích tiểu thuyết ngắn."],
  ["story-short-scan", "Quét bảng tiểu thuyết mạng ngắn. Phân tích dữ liệu nóng trên Zhihu YanYan, Fanqie truyện ngắn, Qimao, Heiyan, Dianzhong và các nền tảng khác.", "Hãy dùng skill story-short-scan, giúp tôi quét và phân tích dữ liệu bảng xếp hạng tiểu thuyết mạng ngắn."],
  ["story-short-write", "Viết tiểu thuyết mạng ngắn. Hỗ trợ sáng tác truyện ngắn, từ ý tưởng đến thành bản thảo.", "Hãy dùng skill story-short-write, giúp tôi tiến hành viết tiểu thuyết mạng ngắn."],
  ["story", "Lối vào định tuyến hộp công cụ tiểu thuyết mạng. Tự động phân phát theo ý định mơ hồ tới công cụ viết, phân tích hoặc quét bảng tương ứng.", "Hãy dùng skill story, theo nhu cầu của tôi tự động định tuyến tới công cụ viết tiểu thuyết mạng phù hợp."],
]

const USAGE =
  "Usage: node generate-opencode-assets.mjs [--source DIR] [--opencode-dir DIR] [--agents-dest DIR] [--commands-dest DIR] [--agents-md-source FILE] [--agents-md-dest FILE] [--check-agents-md] [-h|--help]\n"

export function bodyBashCommands(body) {
  const commands = []
  for (const line of body.split(/\r?\n/)) {
    if (BODY_DELEGATION_RE.test(line)) continue
    BODY_COMMAND_RE.lastIndex = 0
    let match
    while ((match = BODY_COMMAND_RE.exec(line)) !== null) {
      const command = match[1].trim()
      if (command && !commands.includes(command)) commands.push(command)
    }
  }
  return commands
}

export function parseFrontmatter(content) {
  const normalized = content.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n")
  if (!normalized.startsWith("---\n")) return [{}, content]
  const end = normalized.indexOf("\n---\n", 3)
  if (end < 0) return [{}, content]
  const fmText = normalized.slice(3, end).trim()
  const body = normalized.slice(end + 4)
  const fm = {}
  const lines = fmText.split("\n")
  let i = 0
  while (i < lines.length) {
    const stripped = lines[i].trim()
    if (!stripped || stripped.startsWith("#")) {
      i += 1
      continue
    }
    const colon = stripped.indexOf(":")
    if (colon >= 0) {
      const key = stripped.slice(0, colon).trim()
      const val = stripped.slice(colon + 1).trim()
      if (val === "|") {
        const continuation = []
        i += 1
        while (i < lines.length) {
          const contLine = lines[i]
          if ((contLine.startsWith(" ") || contLine.startsWith("\t")) && contLine.trim()) {
            continuation.push(contLine.trim())
            i += 1
          } else if (!contLine.trim()) {
            continuation.push("")
            i += 1
          } else {
            break
          }
        }
        fm[key] = continuation.join("\n").trim()
        continue
      }
      fm[key] = val
    }
    i += 1
  }
  return [fm, body]
}

export function frontmatterWriteGuard(content) {
  const normalized = content.replace(/\r\n/g, "\n")
  const end = normalized.indexOf("\n---\n", 3)
  const frontmatter = normalized.startsWith("---\n") && end > 0 ? normalized.slice(0, end) : ""
  const guardMatch = WRITE_GUARD_RE.exec(frontmatter)
  if (guardMatch) return guardMatch[1]
  const matchers = []
  WRITE_HOOK_MATCHER_RE.lastIndex = 0
  let m
  while ((m = WRITE_HOOK_MATCHER_RE.exec(frontmatter)) !== null) {
    matchers.push(m[1])
  }
  const writeTools = new Set(["Write", "Edit", "MultiEdit", "*", ".*", ""])
  const writeHooked =
    frontmatter.includes("PreToolUse") &&
    (matchers.length === 0 ||
      matchers.some((matcher) => matcher.split("|").some((tool) => writeTools.has(tool.trim()))))
  if (writeHooked) {
    throw new Error(
      "frontmatter đã treo PreToolUse hook cho Write/Edit, nhưng không nhận ra tên chốt chặn của story_hook_cli.js; " +
        "hãy cập nhật WRITE_GUARD_RE và WRITE_GUARD_EDIT_RESOURCES, không được mở edit theo kiểu chưa treo chốt chặn"
    )
  }
  return null
}

function parseList(val, field) {
  return parseCapabilityList(val, field, SUPPORTED_TOOLS, "OpenCode")
}

export function convertClaudeToOpencode(fm, body, writeGuard = null) {
  if (typeof body !== "string") {
    throw new TypeError("convertClaudeToOpencode requires the agent body string")
  }
  const result = {}
  const name = fm.name || ""
  if ("description" in fm) result.description = fm.description
  result.mode = "subagent"

  const tools = "tools" in fm ? parseList(fm.tools, "tools") : []
  const disallowed = "disallowedTools" in fm ? parseList(fm.disallowedTools, "disallowedTools") : []
  const deniedTools = new Set(disallowed)
  const explicitTools = "tools" in fm
  const baseTools = explicitTools ? new Set(tools) : new Set(SUPPORTED_TOOLS)
  const effectiveTools = new Set([...baseTools].filter((t) => !deniedTools.has(t)))

  // Preserve exact rule order (OpenCode evaluates last matching rule).
  const perm = new Map()
  if (explicitTools) perm.set("*", { action: "*", resource: "*", effect: "deny" })
  for (const [action, sourceTools] of TOOL_PERMISSIONS) {
    if (explicitTools) {
      const allowed = [...sourceTools].some((t) => effectiveTools.has(t))
      perm.set(action, { action, resource: "*", effect: allowed ? "allow" : "deny" })
    } else if ([...sourceTools].every((t) => deniedTools.has(t))) {
      perm.set(action, { action, resource: "*", effect: "deny" })
    }
  }

  const mentionedBash = bodyBashCommands(body)
  if (!effectiveTools.has("Bash") && mentionedBash.length > 0) {
    throw new Error(
      `${name || "<unnamed>"}: agent chưa được phép dùng Bash, nhưng thân bài yêu cầu chạy ` +
        mentionedBash.map((c) => `\`${c}\``).join("、") +
        "；hãy viết lại thân bài để dùng workspace do host cung cấp cùng Read/Glob/Grep, không được mở ngoại lệ shell."
    )
  }

  if (writeGuard && perm.get("edit")?.effect === "allow") {
    const resources = WRITE_GUARD_EDIT_RESOURCES[writeGuard]
    if (!resources) {
      throw new Error(`${name || "<unnamed>"}: chốt chặn ghi ${writeGuard} chưa đăng ký quy tắc đường dẫn edit của OpenCode`)
    }
    perm.set("edit", { action: "edit", resource: "*", effect: "deny" })
    for (const resource of resources) {
      perm.set(`edit::${resource}`, { action: "edit", resource, effect: "allow" })
    }
  }

  if (perm.size > 0) result.permissions = [...perm.values()]

  if ("maxTurns" in fm) {
    const parsed = Number.parseInt(fm.maxTurns, 10)
    if (Number.isFinite(parsed) && String(parsed) === String(fm.maxTurns).trim()) {
      result.steps = parsed
    }
  }
  return result
}

export function formatFrontmatter(fm) {
  const lines = ["---"]
  for (const [key, value] of Object.entries(fm)) {
    if (key === "permissions") {
      lines.push("permissions:")
      const entries = Array.isArray(value)
        ? value
        : Object.entries(value).map(([action, effect]) => ({ action, resource: "*", effect }))
      for (const { action, resource, effect } of entries) {
        const actionText = action === "*" ? '"*"' : action
        lines.push(`  - action: ${actionText}`)
        lines.push(`    resource: "${resource}"`)
        lines.push(`    effect: ${effect}`)
      }
    } else if (key === "description" && typeof value === "string" && value.includes("\n")) {
      lines.push("description: |")
      for (const descLine of value.split("\n")) {
        lines.push(`  ${descLine}`)
      }
    } else {
      lines.push(`${key}: ${value}`)
    }
  }
  lines.push("---")
  return `${lines.join("\n")}\n`
}

export function replaceClaudePaths(body) {
  const replacements = [
    [".claude/skills/", ".opencode/skills/"],
    [".claude/agents/", ".opencode/agents/"],
    [".claude/hooks/", ".opencode/hooks/"],
    ["~/.claude/", "~/.config/opencode/"],
    ["$HOME/.claude/", "$HOME/.config/opencode/"],
    ["CLAUDE.md", "AGENTS.md"],
  ]
  let out = body
  for (const [oldStr, newStr] of replacements) {
    if (out.includes(oldStr)) out = out.replaceAll(oldStr, newStr)
  }
  return out.replace(/`Agent\(subagent_type:\s*"([A-Za-z0-9_-]+)"\)`/g, "subagent OpenCode `$1`")
}

export function fixPathRulesSection(body) {
  // Bilingual anchors: accept the legacy Han section (fixtures / old installs)
  // and the Vietnamese section (translated templates). If the section heading
  // is present but a later anchor is missing, fail loud instead of silently
  // emitting an unrewritten Claude path.
  const sectionAnchors = ["## 参考文件路径规则", "## Quy tắc đường dẫn file tham khảo"]
  const rootAnchors = ["**确定项目根目录：**", "**Xác định thư mục gốc dự án:**"]
  const readAnchors = ["读取参考文件时", "Khi đọc file tham khảo"]
  const forbidAnchors = ["禁止只读", "Cấm chỉ đọc"]

  const findFirst = (anchors, from) => {
    let best = -1
    for (const anchor of anchors) {
      const idx = body.indexOf(anchor, from)
      if (idx >= 0 && (best < 0 || idx < best)) best = idx
    }
    return best
  }

  const sectionStart = findFirst(sectionAnchors, 0)
  if (sectionStart < 0) return body
  const rootAnchor = findFirst(rootAnchors, sectionStart)
  if (rootAnchor < 0) {
    throw new Error("fixPathRulesSection: found path-rules heading but missing project-root anchor")
  }
  const readStart = findFirst(readAnchors, rootAnchor)
  if (readStart < 0) {
    throw new Error("fixPathRulesSection: found project-root anchor but missing read-reference anchor")
  }

  // Locate the section end marker (forbid-read sentence or next `\n## `).
  const forbidIdx = findFirst(forbidAnchors, readStart)
  let nextHeadingIdx = body.indexOf("\n## ", readStart)
  if (nextHeadingIdx >= 0 && body[nextHeadingIdx - 1] === "\r") nextHeadingIdx -= 1

  let endIdx = -1
  if (forbidIdx >= 0 && (nextHeadingIdx < 0 || forbidIdx < nextHeadingIdx)) {
    endIdx = forbidIdx
    while (endIdx > readStart && /\s/.test(body[endIdx - 1])) endIdx -= 1
  } else if (nextHeadingIdx >= 0) {
    endIdx = nextHeadingIdx
  }
  if (endIdx < 0) {
    throw new Error("fixPathRulesSection: found read-reference anchor but missing section end")
  }

  const isVietnamese = readAnchors.some((a) => body.startsWith(a, readStart))
  const replacement = isVietnamese
    ? "Khi đọc file tham khảo, trực tiếp Read đường dẫn chuẩn của bản triển khai OpenCode hiện tại, cấm trước đó dùng Glob/Grep để tìm kiếm:\n" +
      "1. `{项目根}/skills/story-setup/references/agent-references/{文件名}`\n" +
      "\n" +
      "File không tồn tại thì trả về sự kiện thiếu sót, do phiên chính nhắc chạy lại `/story-setup`; đừng dò tìm thư mục của CLI khác.\n\n"
    : "读取参考文件时，直接 Read 当前 OpenCode 部署的 canonical 路径，禁止先用 Glob/Grep 搜索：\n" +
      "1. `{项目根}/skills/story-setup/references/agent-references/{文件名}`\n" +
      "\n" +
      "文件不存在时返回缺失事实，由主会话提示重新运行 `/story-setup`；不要探测其他 CLI 的目录。\n\n"
  return body.slice(0, readStart) + replacement + body.slice(endIdx)
}

export function renderAgents(srcDir = DEFAULT_AGENTS_SOURCE) {
  if (!fs.existsSync(srcDir) || !fs.statSync(srcDir).isDirectory()) {
    throw new Error(`source directory does not exist: ${srcDir}`)
  }
  const sources = fs.readdirSync(srcDir).filter((n) => n.endsWith(".md")).sort()
  if (sources.length === 0) {
    throw new Error(`no agent markdown files found in ${srcDir}`)
  }
  const rendered = {}
  for (const filename of sources) {
    const filePath = path.join(srcDir, filename)
    const stem = path.basename(filename, ".md")
    const content = fs.readFileSync(filePath, "utf8")
    const [fm, body] = parseFrontmatter(content)
    const name = String(fm.name || "").trim()
    const description = String(fm.description || "").trim()
    if (!name) throw new Error(`${filePath}: missing agent name`)
    if (name !== stem || !SAFE_NAME_RE.test(name)) {
      throw new Error(`${filePath}: agent name ${JSON.stringify(name)} must match filename ${JSON.stringify(stem)}`)
    }
    if (!description) throw new Error(`${filePath}: missing agent description`)
    const newFm = convertClaudeToOpencode(fm, body, frontmatterWriteGuard(content))
    let newBody = replaceClaudePaths(body)
    newBody = fixPathRulesSection(newBody)
    const output = `${(formatFrontmatter(newFm) + newBody).replace(/\n+$/, "")}\n`
    if (filename in rendered) throw new Error(`duplicate generated agent filename: ${filename}`)
    rendered[filename] = output
  }
  return rendered
}

export function renderCommands() {
  const rendered = {}
  for (const [name, description, prompt] of COMMANDS) {
    rendered[`${name}.md`] =
      `---\ndescription: ${description}\n---\n\n${prompt}\n\nTham số người dùng: $ARGUMENTS\n`
  }
  return rendered
}

export function renderAgentsMd(srcPath = DEFAULT_CLAUDE_TMPL) {
  if (!fs.existsSync(srcPath) || !fs.statSync(srcPath).isFile()) {
    throw new Error(`source template not found: ${srcPath}`)
  }
  const content = fs.readFileSync(srcPath, "utf8")
  let out = replaceClaudePaths(content)
  out = out.replaceAll("自带的记忆（如 auto memory）", "自带的记忆")
  out = out.replaceAll("hooks/rules/agents 一键部署", "plugins/agents/commands 一键部署")
  out = out.replaceAll("bộ nhớ tự kèm của công cụ lập trình (như auto memory)", "bộ nhớ tự kèm của công cụ lập trình")
  out = out.replaceAll("triển khai một chạm hooks/rules/agents", "triển khai một chạm plugins/agents/commands")
  return `${out.replace(/\n+$/, "")}\n`
}

function parseArgs(argv) {
  const result = {
    source: DEFAULT_AGENTS_SOURCE,
    opencodeDir: null,
    agentsDest: null,
    commandsDest: null,
    agentsMdSource: DEFAULT_CLAUDE_TMPL,
    agentsMdDest: null,
    checkAgentsMd: false,
  }
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token === "-h" || token === "--help") {
      process.stdout.write(USAGE)
      process.exit(0)
    } else if (token === "--check-agents-md") {
      result.checkAgentsMd = true
    } else if (
      token === "--source" ||
      token === "--opencode-dir" ||
      token === "--agents-dest" ||
      token === "--commands-dest" ||
      token === "--agents-md-source" ||
      token === "--agents-md-dest"
    ) {
      const value = argv[++i]
      if (!value) throw new Error(`${token} requires a path`)
      const map = {
        "--source": "source",
        "--opencode-dir": "opencodeDir",
        "--agents-dest": "agentsDest",
        "--commands-dest": "commandsDest",
        "--agents-md-source": "agentsMdSource",
        "--agents-md-dest": "agentsMdDest",
      }
      result[map[token]] = path.resolve(value)
    } else {
      throw new Error(`unknown argument: ${token}`)
    }
  }
  if (result.opencodeDir) {
    if (!result.agentsDest) result.agentsDest = path.join(result.opencodeDir, "agents")
    if (!result.commandsDest) result.commandsDest = path.join(result.opencodeDir, "commands")
  }
  return result
}

export function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv)
  if (!opts.agentsDest && !opts.commandsDest && !opts.agentsMdDest && !opts.checkAgentsMd) {
    throw new Error("specify --opencode-dir, --agents-dest, --commands-dest, --agents-md-dest, or --check-agents-md")
  }

  // Validate and render every requested artifact before touching any destination.
  const renderedAgents = opts.agentsDest ? renderAgents(opts.source) : null
  const renderedCommands = opts.commandsDest ? renderCommands() : null
  const renderedAgentsMd = opts.agentsMdDest || opts.checkAgentsMd ? renderAgentsMd(opts.agentsMdSource) : null

  if (opts.checkAgentsMd) {
    const target = opts.agentsMdDest || DEFAULT_OPENCODE_AGENTS_TMPL
    if (!fs.existsSync(target) || fs.readFileSync(target, "utf8") !== renderedAgentsMd) {
      throw new Error(`OpenCode AGENTS.md.tmpl is out of sync with ${opts.agentsMdSource}`)
    }
    process.stdout.write(`OK: ${target} is in sync with ${opts.agentsMdSource}\n`)
    return
  }

  if (renderedAgents) {
    publishFiles(renderedAgents, opts.agentsDest)
    process.stdout.write(`Generated ${Object.keys(renderedAgents).length} OpenCode agents in ${opts.agentsDest}\n`)
  }
  if (renderedCommands) {
    publishFiles(renderedCommands, opts.commandsDest)
    process.stdout.write(`Generated ${Object.keys(renderedCommands).length} OpenCode commands in ${opts.commandsDest}\n`)
  }
  if (renderedAgentsMd && opts.agentsMdDest) {
    fs.mkdirSync(path.dirname(opts.agentsMdDest), { recursive: true })
    fs.writeFileSync(opts.agentsMdDest, renderedAgentsMd, "utf8")
    process.stdout.write(`Generated OpenCode AGENTS.md.tmpl at ${opts.agentsMdDest}\n`)
  }
}

if (isMainModule(import.meta.url)) {
  try {
    main()
  } catch (error) {
    process.stderr.write(`generate-opencode-assets: ${error instanceof Error ? error.message : String(error)}\n`)
    process.exit(2)
  }
}
