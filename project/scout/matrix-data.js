/* Matrix Builder — embedded data, bundle generation, coder prompts, real ZIP builder */
window.MATRIX = (function () {
  const API = "https://api.ruslanmv.com/v1/matrix-bundles";

  const IDEA_EXAMPLES = [
    "A GitHub repo intelligence agent",
    "A document Q&A assistant",
    "A developer portfolio reviewer",
    "A local trend scout for AI topics",
    "A meeting-notes summarizer agent"
  ];

  const CODERS = [
    { id: "claude", name: "Claude Code", url: "https://claude.ai/code", short: "Claude" },
    { id: "codex", name: "Codex / ChatGPT", url: "https://chatgpt.com/", short: "Codex" },
    { id: "cursor", name: "Cursor", url: "https://cursor.com/", short: "Cursor" },
    { id: "gitpilot", name: "GitPilot", url: "https://ruslanmv.com", short: "GitPilot" },
    { id: "bob", name: "IBM Bob", url: "https://ruslanmv.com", short: "IBM Bob" },
    { id: "generic", name: "Any AI coder", url: "", short: "Generic" }
  ];

  function slugify(s) {
    return (s || "matrix-agent").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "matrix-agent";
  }
  function genId() {
    return "mb_" + Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
  }

  /* ---------- saved bundles (mock; TODO: load from account API) ---------- */
  const STD = ["PEP 8", "12-Factor", "OpenAPI", "OWASP ASVS", "CI/CD"];
  const SAVED_BUNDLES = [
    { id: "mb_2h90dkp9h4", name: "a-github-repo-intelligence-agent", description: "Scans and summarizes GitHub repositories with context-aware insights.", status: "ready", version: "v1.0.0", files: 13, updated: "Updated 2h ago", stack: ["Python", "FastAPI", "React", "Docker"], standards: STD },
    { id: "mb_docqa771a2", name: "document-qa-assistant", description: "Answers questions from your documents using RAG and citations.", status: "validated", version: "v1.1.0", files: 11, updated: "Updated 1d ago", stack: ["Python", "FastAPI", "React"], standards: STD },
    { id: "mb_portf93kk1", name: "portfolio-reviewer", description: "Provides structured feedback on developer portfolios and projects.", status: "ready", version: "v1.0.0", files: 9, updated: "Updated 2d ago", stack: ["Python", "FastAPI"], standards: STD.slice(0, 4) },
    { id: "mb_cbexp4a8c2", name: "codebase-explainer", description: "Explains codebases and generates architecture overviews.", status: "draft", version: "v0.2.0", files: 7, updated: "Updated 3d ago", stack: ["Python", "FastAPI"], standards: STD.slice(0, 3) },
    { id: "mb_apispec55d", name: "api-spec-generator", description: "Generates OpenAPI specs from code and documentation.", status: "validated", version: "v1.0.2", files: 8, updated: "Updated 4d ago", stack: ["Python", "FastAPI"], standards: STD },
    { id: "mb_relnotes19", name: "release-notes-bot", description: "Creates clear, concise release notes from changelogs.", status: "draft", version: "v0.1.0", files: 6, updated: "Updated 5d ago", stack: ["Python"], standards: STD.slice(0, 3) },
    { id: "mb_secrev7c30", name: "security-review-agent", description: "Reviews code for security issues and best practices.", status: "validated", version: "v1.2.0", files: 12, updated: "Updated 6d ago", stack: ["Python", "FastAPI", "Docker"], standards: STD },
    { id: "mb_onbgd6f1aa", name: "onboarding-guide-generator", description: "Generates onboarding guides tailored to your codebase.", status: "draft", version: "v0.1.0", files: 5, updated: "Updated 1w ago", stack: ["Python", "React"], standards: STD.slice(0, 3) }
  ];

  const THUMB_VARIANTS = ["sphere", "wave", "mesh", "radial", "spiral", "pyramid", "beam", "grid"];
  function thumbVariant(id) {
    let h = 0; for (let i = 0; i < id.length; i++) h = id.charCodeAt(i) + ((h << 5) - h);
    return THUMB_VARIANTS[Math.abs(h) % THUMB_VARIANTS.length];
  }

  /* version bump for the update page */
  function nextVersion(current, changeType) {
    const m = /v?(\d+)\.(\d+)\.(\d+)/.exec(current || "v1.0.0") || [null, "1", "0", "0"];
    let [maj, min, pat] = [+m[1], +m[2], +m[3]];
    if (changeType === "small") pat += 1;
    else if (changeType === "arch") { maj += 1; min = 0; pat = 0; }
    else { min += 1; pat = 0; }
    return "v" + maj + "." + min + "." + pat;
  }
  const CHANGE_SUMMARY = {
    small: ["Refine prompt pack", "Tighten acceptance criteria", "Patch the contract"],
    feature: ["Add authentication", "Add dashboard page", "Update prompt pack"],
    arch: ["Re-architect the blueprint", "Update locked standards", "Rebuild the task list"]
  };

  /* ---------- batches / build timeline (mock; TODO: account API) ---------- */
  const BATCHES = [
    { n: "01", title: "Project skeleton", short: "Skeleton", goal: "Initialize the repository, folder structure, configs, and placeholder files.", commit: "#001", status: "passed", coder: "Codex", files: ["backend/main.py", "frontend/src/App.tsx", "README.md"], commands: ["npm install", "npm run build", "pytest"], notes: "Created the initial FastAPI + React skeleton.", meta: ["Prompt used", "18 files allowed", "Tests passed"] },
    { n: "02", title: "Add authentication", short: "Auth", goal: "Implement JWT authentication with login, logout, and protected routes.", commit: "#002", status: "passed", coder: "Codex", files: ["backend/auth.py", "frontend/login.tsx", "tests/test_auth.py"], commands: ["pytest", "npm test"], notes: "Added JWT login, logout, and protected routes.", meta: ["Prompt used", "12 files changed", "Validation passed"] },
    { n: "03", title: "Add dashboard", short: "Dashboard", goal: "Add a private dashboard view with protected routes and data widgets.", commit: "#003", status: "repair", issue: "Dashboard route is not protected", meta: ["Prompt used", "8 files changed", "1 rule failed"] },
    { n: "04", title: "Repo upload and analysis", short: "Repo upload", goal: "Add GitHub repository upload and analysis.", status: "planned", meta: [] }
  ];
  const VALIDATION = {
    status: "repair",
    headline: "Needs repair",
    note: "The AI output mostly followed the contract, but one rule failed.",
    issue: "Dashboard route is not protected.",
    file: "frontend/dashboard/page.tsx"
  };

  function nextBatchNum(current) {
    const n = parseInt(current, 10) || BATCHES.length;
    return String(n + 1).padStart(2, "0");
  }
  function batchTitle(req) {
    let t = (req || "").trim().split(/[.\n]/)[0].replace(/^(add|build|create|implement|make)\s+/i, "");
    t = t.charAt(0).toUpperCase() + t.slice(1);
    return t || "New batch";
  }
  function batchPrompt(bundle, batchNum, req) {
    return `You are the implementation worker. Continue the build under contract.

Project: ${bundle.name}
Batch: ${batchNum}
Task: ${req}

Rules:
- Implement only Batch ${batchNum}.
- Do not change the architecture or locked standards.
- Stay inside MATRIX_ALLOWED_CHANGES.md.
- Run MATRIX_VALIDATION before you finish.`;
  }
  function repairPrompt(bundle, issue, file) {
    return `You are the implementation worker. Repair the last batch under contract.

Project: ${bundle.name}
Failed rule: ${issue}
File: ${file}

Rules:
- Fix only this issue.
- Do not change unrelated code or the architecture.
- Re-run MATRIX_VALIDATION before you finish.`;
  }

  /* coder-specific prompt for a single batch */
  function batchCoderPrompt(coderId, buildName, batch) {
    const who = (CODERS.find(c => c.id === coderId) || CODERS[5]);
    const intro = coderId === "generic" ? "You are the implementation worker." : `You are ${who.name}, an expert software engineer.`;
    if (batch.n === "01") {
      return `${intro}
Build the initial project skeleton for the ${buildName}.
Follow the blueprint and standards in this bundle.
Do not implement features yet—create the structure, configs, and placeholders only.
Return the full file tree and mark all tasks as complete.
Return: files changed, commands run, test result, and a short summary.`;
    }
    return `${intro}
Batch ${batch.n} — ${batch.title}.
${batch.goal}

Rules:
- Implement only Batch ${batch.n}.
- Do not change MATRIX_BLUEPRINT.yaml or MATRIX_STANDARDS.lock.
- Update tests and docs accordingly.
Return: files changed, commands run, test result, and a short summary.`;
  }
  // current batch + a status-stamped preview list relative to it
  function batchView(current) {
    const ci = Math.max(0, BATCHES.findIndex(b => b.n === (current || "01")));
    const cur = BATCHES[ci] || BATCHES[0];
    const preview = BATCHES.map((b, i) => ({
      n: b.n, title: b.title,
      state: i < ci ? "passed" : i === ci ? "ready" : (b.status === "planned" ? "planned" : "pending")
    }));
    return { cur, ci, preview };
  }

  /* three controlled blueprint candidates derived from any idea */
  function candidates(idea) {
    const slug = slugify(idea);
    return [
      {
        id: "minimal", tier: "Minimal", name: slug + "-lite",
        summary: "The smallest controlled scaffold — validate the idea fast.",
        stack: ["Python", "FastAPI"], files: 14, difficulty: "Easy", time: "a weekend",
        standards: ["PEP 8", "12-Factor", "Semantic API"]
      },
      {
        id: "standard", tier: "Standard", recommended: true, name: slug,
        summary: "Balanced architecture with tests, docs and CI — ready to ship.",
        stack: ["Python", "FastAPI", "React", "Docker"], files: 31, difficulty: "Medium", time: "~1 week",
        standards: ["PEP 8", "12-Factor", "OpenAPI", "OWASP ASVS", "CI/CD"]
      },
      {
        id: "production", tier: "Production", name: slug + "-pro",
        summary: "Hardened, observable and scalable for real users.",
        stack: ["Python", "FastAPI", "React", "Docker", "K8s", "Postgres"], files: 58, difficulty: "Hard", time: "~3 weeks",
        standards: ["PEP 8", "12-Factor", "OpenAPI", "OWASP ASVS", "CI/CD", "OpenTelemetry", "SLSA"]
      }
    ];
  }

  function bundleUrl(id) { return API + "/" + id; }

  /* coder-specific prompt — the "contract, not a prompt" */
  function coderPrompt(coderId, idea, cand, id) {
    const coder = CODERS.find(c => c.id === coderId) || CODERS[5];
    const url = bundleUrl(id);
    return `You are not the architect. You are the implementation worker${coder.id !== "generic" ? " (" + coder.name + ")" : ""}.

Fetch this Matrix Bundle:
${url}

Read, in order:
- README.md
- MATRIX_BLUEPRINT.yaml
- MATRIX_STANDARDS.lock
- MATRIX_TASKS.md
- MATRIX_ALLOWED_CHANGES.md
- MATRIX_ACCEPTANCE_CRITERIA.md
- MATRIX_VALIDATION.md

Project: ${idea}
Blueprint: ${cand.name} (${cand.tier})

Rules:
- Implement only Task 01.
- Do not change the architecture.
- Do not add unapproved dependencies.
- Do not modify the MATRIX_* control files.
- Run MATRIX_VALIDATION before you finish.`;
  }

  /* the files that make up the Matrix Bundle */
  function bundleFiles(idea, cand, id) {
    const url = bundleUrl(id);
    const f = [];
    f.push({ name: "README.md", content:
`# Matrix Bundle — ${cand.name}

> A controlled build contract, not a vague prompt.

Idea: ${idea}
Blueprint: ${cand.tier}
Bundle: ${id}
Stack: ${cand.stack.join(", ")}

## How to build
1. Read MATRIX_BLUEPRINT.yaml
2. Follow MATRIX_TASKS.md, one task at a time
3. Stay inside MATRIX_ALLOWED_CHANGES.md
4. Pass MATRIX_ACCEPTANCE_CRITERIA.md
5. Run MATRIX_VALIDATION.md before finishing

Send to an AI coder with the prompts in coder-prompts/.
` });
    f.push({ name: "MATRIX_BLUEPRINT.yaml", content:
`apiVersion: matrix.builder/v1
kind: Blueprint
metadata:
  name: ${cand.name}
  tier: ${cand.tier.toLowerCase()}
  bundle: ${id}
idea: >
  ${idea}
stack:
${cand.stack.map(s => "  - " + s).join("\n")}
architecture:
  frontend: ${cand.stack.includes("React") ? "react" : "none"}
  backend: fastapi
  database: ${cand.stack.includes("Postgres") ? "postgres" : "sqlite"}
  deploy: ${cand.stack.includes("K8s") ? "kubernetes" : "docker"}
` });
    f.push({ name: "MATRIX_STANDARDS.lock", content:
`# Locked standards — do not edit
${cand.standards.map(s => "- " + s).join("\n")}
` });
    f.push({ name: "MATRIX_TASKS.md", content:
`# Tasks (implement one at a time)

## Task 01 — Project scaffold
Create the folder structure and entrypoints defined in MATRIX_BLUEPRINT.yaml.

## Task 02 — Core domain
Implement the core logic for: ${idea}.

## Task 03 — API surface
Expose the documented endpoints (OpenAPI).

## Task 04 — Tests & validation
Add tests and pass MATRIX_VALIDATION.md.
` });
    f.push({ name: "MATRIX_ALLOWED_CHANGES.md", content:
`# Allowed changes
- Files under src/, app/, tests/
- New routes that match the blueprint

# Forbidden
- Editing MATRIX_* control files
- New top-level dependencies not in MATRIX_STANDARDS.lock
- Changing the architecture
` });
    f.push({ name: "MATRIX_ACCEPTANCE_CRITERIA.md", content:
`# Acceptance criteria
- All tasks implemented and tested
- Lints clean against MATRIX_STANDARDS.lock
- API matches the documented contract
- No secrets committed
` });
    f.push({ name: "MATRIX_VALIDATION.md", content:
`# Validation
Run:
\`\`\`
make validate   # lint + tests + standards check
\`\`\`
The build is "approved" only when validation passes with no drift.
` });
    CODERS.forEach(c => {
      f.push({ name: "coder-prompts/" + c.id + ".md", content: coderPrompt(c.id, idea, cand, id) });
    });
    return f;
  }

  /* ---------- minimal store-method ZIP writer (real, no deps) ---------- */
  const MZIP = (function () {
    let table;
    function makeTable() { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; } return t; }
    function crc32(b) { if (!table) table = makeTable(); let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = (c >>> 8) ^ table[(c ^ b[i]) & 0xFF]; return (c ^ 0xFFFFFFFF) >>> 0; }
    const sb = s => new TextEncoder().encode(s);
    const u16 = v => [v & 0xFF, (v >> 8) & 0xFF];
    const u32 = v => [v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF];
    function makeZip(files) {
      const enc = files.map(f => { const name = sb(f.name), data = sb(f.content); return { name, data, crc: crc32(data) }; });
      const parts = []; const central = []; let offset = 0;
      enc.forEach(f => {
        const h = new Uint8Array([].concat([0x50, 0x4b, 0x03, 0x04], u16(20), u16(0), u16(0), u16(0), u16(0), u32(f.crc), u32(f.data.length), u32(f.data.length), u16(f.name.length), u16(0)));
        parts.push(h, f.name, f.data); central.push({ f, offset }); offset += h.length + f.name.length + f.data.length;
      });
      const cdStart = offset; const cd = []; let cdSize = 0;
      central.forEach(({ f, offset }) => {
        const r = new Uint8Array([].concat([0x50, 0x4b, 0x01, 0x02], u16(20), u16(20), u16(0), u16(0), u16(0), u16(0), u32(f.crc), u32(f.data.length), u32(f.data.length), u16(f.name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset)));
        cd.push(r, f.name); cdSize += r.length + f.name.length;
      });
      const end = new Uint8Array([].concat([0x50, 0x4b, 0x05, 0x06], u16(0), u16(0), u16(enc.length), u16(enc.length), u32(cdSize), u32(cdStart), u16(0)));
      return new Blob([...parts, ...cd, end], { type: "application/zip" });
    }
    return { makeZip };
  })();

  return { IDEA_EXAMPLES, CODERS, candidates, bundleFiles, coderPrompt, bundleUrl, genId, slugify, MZIP, SAVED_BUNDLES, thumbVariant, nextVersion, CHANGE_SUMMARY, BATCHES, VALIDATION, nextBatchNum, batchTitle, batchPrompt, repairPrompt, batchCoderPrompt, batchView };
})();
