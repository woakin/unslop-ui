import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const dirName = path.basename(rootDir);
const skillPath = path.join(rootDir, 'SKILL.md');
const readmePath = path.join(rootDir, 'README.md');

console.log('Running Unslop UI Skill Validation...');
console.log('-------------------------------------');

let errors = 0;

function check(condition, okMsg, failMsg) {
  if (condition) {
    console.log(`PASS: ${okMsg}`);
  } else {
    console.error(`FAIL: ${failMsg}`);
    errors++;
  }
}

/**
 * Minimal zero-dependency YAML frontmatter parser supporting single-line scalars,
 * block scalars (>-, |, >, |-), and one-level nested maps (metadata).
 * Also flags unquoted ": " inside single-line plain scalars (a common YAML bug).
 */
function parseFrontmatter(yamlBlock) {
  const lines = yamlBlock.split('\n');
  const result = {};
  const syntaxErrors = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i++;
      continue;
    }

    const keyMatch = line.match(/^([a-zA-Z0-9_-]+):(.*)$/);
    if (!keyMatch) {
      syntaxErrors.push(`Unexpected top-level line ${i + 1}: ${line}`);
      i++;
      continue;
    }

    const key = keyMatch[1];
    const rawVal = keyMatch[2].trim();

    if (rawVal === '' ) {
      // Nested map (e.g., metadata:)
      const map = {};
      i++;
      while (i < lines.length && /^[ \t]+/.test(lines[i])) {
        const nested = lines[i].trim();
        if (nested && !nested.startsWith('#')) {
          const nestedMatch = nested.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
          if (!nestedMatch) {
            syntaxErrors.push(`Invalid nested line ${i + 1}: ${lines[i]}`);
          } else {
            let val = nestedMatch[2].trim();
            if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
              val = val.slice(1, -1);
            } else if (val.includes(': ')) {
              syntaxErrors.push(`Unquoted ": " in scalar for ${key}.${nestedMatch[1]} (line ${i + 1})`);
            }
            map[nestedMatch[1]] = val;
          }
        }
        i++;
      }
      result[key] = map;
      continue;
    }

    if (/^[>|][-+]?$/.test(rawVal)) {
      // Folded or literal block scalar
      const isFolded = rawVal.startsWith('>');
      const blockLines = [];
      i++;
      while (i < lines.length && (/^[ \t]+/.test(lines[i]) || lines[i].trim() === '')) {
        blockLines.push(lines[i].trim());
        i++;
      }
      result[key] = (isFolded ? blockLines.join(' ') : blockLines.join('\n')).trim();
      continue;
    }

    // Single-line scalar
    let val = rawVal;
    const isQuoted =
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"));
    if (isQuoted) {
      val = val.slice(1, -1);
    } else if (val.includes(': ')) {
      syntaxErrors.push(`Unquoted ": " in single-line scalar for "${key}" (line ${i + 1})`);
    }
    result[key] = val;
    i++;
  }

  return { data: result, syntaxErrors };
}

// 1. Core files exist
check(fs.existsSync(skillPath), 'SKILL.md exists', 'SKILL.md not found');
check(fs.existsSync(readmePath), 'README.md exists', 'README.md not found');
check(fs.existsSync(path.join(rootDir, 'LICENSE')), 'LICENSE exists', 'LICENSE not found');

if (!fs.existsSync(skillPath)) {
  process.exit(1);
}

// 2. Frontmatter parsing and Agent Skills spec compliance (agentskills.io)
const skillContent = fs.readFileSync(skillPath, 'utf8');
const frontmatterMatch = skillContent.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
check(Boolean(frontmatterMatch), 'YAML frontmatter block found', 'Missing or malformed YAML frontmatter in SKILL.md');

if (frontmatterMatch) {
  const { data: fm, syntaxErrors } = parseFrontmatter(frontmatterMatch[1]);
  const body = frontmatterMatch[2];

  check(
    syntaxErrors.length === 0,
    'YAML frontmatter has zero syntax issues',
    `YAML syntax issues: ${syntaxErrors.join('; ')}`
  );

  // Spec: name (required, 1-64 chars, lowercase alphanumeric + single hyphens, matches directory)
  const name = typeof fm.name === 'string' ? fm.name : '';
  check(
    name.length >= 1 && name.length <= 64 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name),
    `Skill name follows spec (${name})`,
    `Invalid skill name "${name}": must be 1-64 chars, lowercase a-z/0-9 with single hyphens`
  );
  check(
    !/\b(anthropic|claude)\b/i.test(name),
    'Skill name contains no reserved words',
    `Skill name "${name}" contains reserved word`
  );
  check(
    name === dirName,
    `Skill name matches parent directory (${dirName})`,
    `Skill name "${name}" does not match parent directory "${dirName}"`
  );

  // Spec: description (required, 1-1024 chars, includes negative trigger boundary)
  const desc = typeof fm.description === 'string' ? fm.description : '';
  check(
    desc.length >= 1 && desc.length <= 1024,
    `Description length compliant (${desc.length} chars <= 1024)`,
    `Description length invalid (${desc.length} chars; must be 1..1024)`
  );
  check(
    /do not use/i.test(desc),
    'Description includes negative trigger boundary ("Do not use...")',
    'Description should include negative triggers to avoid false activations'
  );

  // Spec: compatibility (optional, <= 500 chars)
  if (typeof fm.compatibility === 'string') {
    check(
      fm.compatibility.length <= 500,
      `Compatibility length compliant (${fm.compatibility.length} chars <= 500)`,
      `Compatibility exceeds 500 chars (${fm.compatibility.length})`
    );
  }

  // Spec: license & metadata
  check(typeof fm.license === 'string' && fm.license.length > 0, `License declared (${fm.license})`, 'Missing license field');
  check(
    fm.metadata && typeof fm.metadata === 'object' && typeof fm.metadata.version === 'string',
    `Metadata version declared (${fm.metadata?.version})`,
    'Missing metadata.version'
  );

  // Spec: SKILL.md body length (< 500 lines for progressive disclosure)
  const bodyLines = body.split('\n').length;
  check(
    bodyLines <= 500,
    `SKILL.md body is lean (${bodyLines} lines <= 500)`,
    `SKILL.md body exceeds 500 lines (${bodyLines})`
  );
}

// 3. Verify all relative ./references/* links in SKILL.md resolve to files and have exact counts
const refMatches = [...skillContent.matchAll(/\.\/references\/[a-z0-9-]+\.md/g)];
const uniqueRefs = [...new Set(refMatches.map((m) => m[0]))];
check(
  uniqueRefs.length === 4,
  'SKILL.md references all 4 expected reference guides',
  `Expected 4 reference guides in SKILL.md, found ${uniqueRefs.length}`
);

const expectedCounts = {
  './references/unslop-visual-and-copy.md': 22,
  './references/unslop-ux-and-stability.md': 18,
  './references/craft-ergonomics-and-optics.md': 7,
  './references/craft-motion-and-feedback.md': 12
};

let totalRules = 0;
for (const relPath of uniqueRefs) {
  const fullPath = path.join(rootDir, relPath);
  const exists = fs.existsSync(fullPath);
  check(exists, `Referenced file exists: ${relPath}`, `Referenced file missing: ${relPath}`);
  if (exists) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const ruleHeadings = content.match(/^### \d+\./gm) || [];
    totalRules += ruleHeadings.length;
    const expected = expectedCounts[relPath];
    if (expected !== undefined) {
      check(
        ruleHeadings.length === expected,
        `${relPath} defines ${ruleHeadings.length}/${expected} rules/details`,
        `${relPath} expected ${expected} numbered headings, found ${ruleHeadings.length}`
      );
    }
  }
}

check(
  totalRules === 59,
  `Total catalog coverage verified (${totalRules} rules/details: 40 Unslop + 19 Craft)`,
  `Expected 59 total rules/details, found ${totalRules}`
);

// 4. Verify all relative markdown links in README.md resolve
if (fs.existsSync(readmePath)) {
  const readmeContent = fs.readFileSync(readmePath, 'utf8');
  const mdLinks = [...readmeContent.matchAll(/\]\((\.\/[^)#]+)\)/g)].map((m) => m[1]);
  for (const rel of new Set(mdLinks)) {
    check(
      fs.existsSync(path.join(rootDir, rel)),
      `README relative link exists: ${rel}`,
      `README broken relative link: ${rel}`
    );
  }

  // 5. Dogfooding check: no em-dashes in SKILL.md or README.md (Rule #18)
  check(!skillContent.includes('—'), 'SKILL.md contains no em-dashes (Rule #18 dogfooding)', 'SKILL.md contains an em-dash (—)');
  check(!readmeContent.includes('—'), 'README.md contains no em-dashes (Rule #18 dogfooding)', 'README.md contains an em-dash (—)');
}

console.log('-------------------------------------');
if (errors === 0) {
  console.log('ALL CHECKS PASSED: unslop-ui skill is compliant.');
  process.exit(0);
} else {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}
