#!/usr/bin/env python3
"""Check that translated Markdown contains no remaining Han characters.

Contract (batch B1, localization spec):
  Usage:
    python3 scripts/check-vi-cjk.py [PATH] [--parity <git-ref>]
  PATH defaults to the repository root computed from this script's
  location (the parent directory of the scripts/ directory).

  Scan set (prefix rules, applied to paths relative to PATH):
    (a) *.md and *.md.tmpl under skills/, excluding the other-host
        directories skills/story-setup/references/{codex,generic,
        openclaw,reasonix,zcode,antigravity}/
    (b) *.md under docs/, excluding *_EN.md
    (c) *.md at the repository root, excluding *_EN.md and
        CHANGELOG.md (historical tier, kept original)
    (d) scripts/README.md and scripts/bench/README.md
  Excluded meta-artifacts:
    docs/localization-inventory.md, docs/localization-allowlist.txt,
    and this script itself.

  Files are found by walking the filesystem (followlinks=False),
  skipping .git and explicitly skipping the .agents/skills symlink
  (which would otherwise duplicate the whole skills/ tree).

  For each scanned file, Han characters (U+4E00-U+9FFF) are searched
  in the file content and in its relative path. The allowlist at
  docs/localization-allowlist.txt (under the scan root) lists plain
  literal substrings (never regex), one per line as
  literal<TAB>reason; blank lines and lines starting with # are
  ignored. A non-comment, non-blank allowlist line without a TAB is
  malformed (fail closed): it is reported with its line number and
  the run exits 1. Occurrences of an allowlisted literal are removed
  before the Han search, in both content and path. A scan-set file
  that cannot be read/decoded is never skipped silently: a warning
  goes to stderr and the run exits 1. An explicitly named file that
  is a meta-artifact or inside an excluded host directory prints an
  "excluded: <path>" warning (run still exits 0). For an explicitly
  named file outside the repository root, a meta-artifact is also
  recognised by an exact two-component path tail
  (docs/localization-inventory.md, docs/localization-allowlist.txt or
  scripts/check-vi-cjk.py) so an outside copy is reported excluded
  instead of being scanned fail-closed; a bare basename without that
  tail does not match and is still scanned. Exit 1 if any Han
  remains outside the allowlist (hits printed as file:line:col,
  capped), exit 0 when clean.

  --parity <git-ref>: for each scanned file present in both the
  worktree and <git-ref>:<path> (files present on only one side are
  skipped), compare structural counts computed OUTSIDE code fences:
  headings (lines matching ^#{1,6}\\s), fence blocks (opening ```
  lines), and inline links (](...) occurrences, images included;
  reference-style links and autolinks are ignored). Files are read
  as utf-8-sig. Exit 1 if any count differs, exit 0 otherwise.
  --parity may be combined with a PATH argument (directory or file).
"""

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

HAN_RE = re.compile("[\u4e00-\u9fff]")
HEADING_RE = re.compile(r"^#{1,6}\s")
LINK_RE = re.compile(r"\]\(")

EXCLUDED_HOST_DIRS = (
    "codex",
    "generic",
    "openclaw",
    "reasonix",
    "zcode",
    "antigravity",
)
META_ARTIFACTS = {
    "docs/localization-inventory.md",
    "docs/localization-allowlist.txt",
    "scripts/check-vi-cjk.py",
    # Historical tier (decision 2): the old CHANGELOG body is kept
    # original and is outside the runtime scan set.
    "CHANGELOG.md",
}
# Exact tails for recognising meta-artifacts named explicitly outside
# the repository root. Only multi-component entries qualify; a bare
# basename such as "localization-inventory.md" alone never matches.
META_ARTIFACT_TAILS = tuple(
    tuple(m.split("/")) for m in META_ARTIFACTS if "/" in m
)


def has_meta_artifact_suffix(path) -> bool:
    parts = Path(path).resolve().parts
    return any(parts[-len(tail):] == tail for tail in META_ARTIFACT_TAILS)


EXTRA_SCAN_FILES = {
    "scripts/README.md",
    "scripts/bench/README.md",
}
MAX_PRINTED_HITS = 300


def default_repo_root() -> Path:
    return Path(__file__).resolve().parent.parent


def is_in_scan_set(rel: str) -> bool:
    if rel in META_ARTIFACTS:
        return False
    if rel in EXTRA_SCAN_FILES:
        return True
    for host in EXCLUDED_HOST_DIRS:
        if rel.startswith(f"skills/story-setup/references/{host}/"):
            return False
    if rel.startswith("skills/"):
        return rel.endswith(".md") or rel.endswith(".md.tmpl")
    if rel.startswith("docs/"):
        return rel.endswith(".md") and not rel.endswith("_EN.md")
    if "/" not in rel:
        return rel.endswith(".md") and not rel.endswith("_EN.md")
    return False


def collect_files(scan_root: Path):
    """Return sorted relative POSIX paths in the scan set."""
    results = []
    for dirpath, dirnames, filenames in os.walk(scan_root, followlinks=False):
        current = Path(dirpath)
        kept = []
        for dirname in dirnames:
            full = current / dirname
            if dirname == ".git":
                continue
            # Explicitly skip the .agents/skills symlink: never scan
            # the skills/ tree a second time through it.
            if full == scan_root / ".agents" / "skills" and full.is_symlink():
                continue
            if full.is_symlink():
                continue
            kept.append(dirname)
        dirnames[:] = sorted(kept)
        for filename in sorted(filenames):
            full = current / filename
            try:
                rel = full.relative_to(scan_root).as_posix()
            except ValueError:
                continue
            if is_in_scan_set(rel):
                results.append(rel)
    return sorted(results)


def read_allowlist(allowlist_path: Path):
    """Return (literals, errors); errors are (lineno, raw) for malformed lines.

    A non-comment, non-blank line without a TAB separator is malformed
    (fail closed): it is reported instead of being silently treated as a
    bare literal.
    """
    literals = []
    errors = []
    if not allowlist_path.is_file():
        return literals, errors
    text = allowlist_path.read_text(encoding="utf-8-sig", errors="replace")
    for lineno, raw in enumerate(text.splitlines(), start=1):
        if not raw.strip():
            continue
        if raw.lstrip().startswith("#"):
            continue
        if "\t" not in raw:
            errors.append((lineno, raw))
            continue
        literal = raw.split("\t", 1)[0].strip()
        if literal:
            literals.append(literal)
        else:
            errors.append((lineno, raw))
    # Longest first so specific path literals win over short ones.
    literals.sort(key=len, reverse=True)
    return literals, errors


def strip_literals(text: str, literals) -> str:
    for literal in literals:
        if literal in text:
            text = text.replace(literal, "")
    return text


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8-sig", errors="replace")


def read_text_strict(path: Path) -> str:
    # Strict decoding so undecodable content fails closed in scan mode
    # instead of being silently coerced via errors="replace".
    return path.read_text(encoding="utf-8-sig")


def scan_han(scan_root: Path, rels, literals):
    hits = []  # (rel, line, col)
    files_with_han = set()
    read_errors = []
    for rel in rels:
        full = scan_root / rel
        cleaned_path = strip_literals(rel, literals)
        if HAN_RE.search(cleaned_path):
            hits.append((rel, 0, 0))
            files_with_han.add(rel)
        try:
            text = read_text_strict(full)
        except (OSError, UnicodeDecodeError) as exc:
            # Never skip an unreadable scan-set file silently: warn on
            # stderr and fail the run (exit 1 in main).
            print(
                f"warning: cannot read {rel}: {exc}",
                file=sys.stderr,
            )
            read_errors.append(rel)
            continue
        for lineno, line in enumerate(text.splitlines(), start=1):
            cleaned = strip_literals(line, literals)
            for match in HAN_RE.finditer(cleaned):
                hits.append((rel, lineno, match.start() + 1))
                files_with_han.add(rel)
    return hits, files_with_han, read_errors


def parity_counts(text: str):
    headings = 0
    fence_blocks = 0
    links = 0
    in_fence = False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            if in_fence:
                in_fence = False
            else:
                in_fence = True
                fence_blocks += 1
            continue
        if in_fence:
            continue
        if HEADING_RE.match(line):
            headings += 1
        links += len(LINK_RE.findall(line))
    return headings, fence_blocks, links


def git_show(scan_root: Path, ref: str, rel: str):
    proc = subprocess.run(
        ["git", "-C", str(scan_root), "show", f"{ref}:{rel}"],
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
    )
    if proc.returncode != 0:
        return None
    return proc.stdout.decode("utf-8-sig", errors="replace")


def run_parity(scan_root: Path, rels, ref: str) -> int:
    compared = 0
    mismatches = 0
    read_errors = 0
    for rel in rels:
        full = scan_root / rel
        if not full.is_file():
            continue
        ref_text = git_show(scan_root, ref, rel)
        if ref_text is None:
            continue
        compared += 1
        try:
            work_text = read_text_strict(full)
        except (OSError, UnicodeDecodeError) as exc:
            print(f"warning: cannot read {rel}: {exc}", file=sys.stderr)
            read_errors += 1
            continue
        work_counts = parity_counts(work_text)
        ref_counts = parity_counts(ref_text)
        if work_counts != ref_counts:
            mismatches += 1
            print(
                f"{rel}: heading worktree={work_counts[0]} ref={ref_counts[0]}; "
                f"fence-blocks worktree={work_counts[1]} ref={ref_counts[1]}; "
                f"links worktree={work_counts[2]} ref={ref_counts[2]}"
            )
    print(f"parity_ref: {ref}")
    print(f"files_compared: {compared}")
    print(f"files_mismatched: {mismatches}")
    if read_errors:
        print(f"files_unreadable: {read_errors}", file=sys.stderr)
    return 1 if (mismatches or read_errors) else 0


def resolve_scan(path_arg):
    """Return (scan_root, explicit_rels_or_None)."""
    repo_root = default_repo_root()
    if path_arg is None:
        return repo_root, None
    target = Path(path_arg)
    if target.is_file():
        # Prefer the script's repo root when the file lives inside it,
        # so relative paths and git show use repository paths.
        try:
            rel = target.resolve().relative_to(repo_root)
            return repo_root, [rel.as_posix()]
        except ValueError:
            return target.parent, [target.name]
    return target, None


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(
        description="Fail if Han characters remain outside the allowlist."
    )
    parser.add_argument(
        "path",
        nargs="?",
        default=None,
        help="Repository root, directory, or single file to scan "
        "(default: repo root computed from this script).",
    )
    parser.add_argument(
        "--parity",
        default=None,
        metavar="GIT_REF",
        help="Compare heading/fence/link counts against this git ref.",
    )
    args = parser.parse_args(argv)

    scan_root, explicit_rels = resolve_scan(args.path)
    if explicit_rels is not None:
        # An explicitly named file is scanned even if a prefix rule
        # would not normally include it, unless it is a meta-artifact
        # or inside an excluded other-host directory. Excluded files
        # get a visible warning (still exit 0) so "excluded" is
        # distinguishable from "clean".
        rels = []
        meta_suffix = args.path is not None and has_meta_artifact_suffix(
            Path(args.path)
        )
        for r in explicit_rels:
            excluded_host = any(
                r.startswith(f"skills/story-setup/references/{host}/")
                for host in EXCLUDED_HOST_DIRS
            )
            if r in META_ARTIFACTS or excluded_host or meta_suffix:
                print(
                    f"excluded: {args.path if meta_suffix else r}",
                    file=sys.stderr,
                )
            else:
                rels.append(r)
    else:
        rels = collect_files(scan_root)

    if args.parity is not None:
        # In parity mode a single explicit file always participates.
        return run_parity(scan_root, rels, args.parity)

    allowlist_path = scan_root / "docs" / "localization-allowlist.txt"
    if not allowlist_path.is_file():
        fallback = default_repo_root() / "docs" / "localization-allowlist.txt"
        if fallback.is_file() and fallback.resolve() != allowlist_path.resolve():
            # Only fall back for the real repository root, never for a
            # self-test root that intentionally has its own allowlist.
            if scan_root.resolve() == default_repo_root():
                allowlist_path = fallback
    literals, allowlist_errors = read_allowlist(allowlist_path)
    for lineno, raw in allowlist_errors:
        print(
            f"{allowlist_path}:{lineno}: allowlist line without TAB "
            f"separator: {raw}",
            file=sys.stderr,
        )

    hits, files_with_han, read_errors = scan_han(scan_root, rels, literals)
    for rel, lineno, col in hits[:MAX_PRINTED_HITS]:
        if lineno == 0:
            print(f"{rel}:0:0: path contains Han")
        else:
            print(f"{rel}:{lineno}:{col}: Han outside allowlist")
    if len(hits) > MAX_PRINTED_HITS:
        print(f"... ({len(hits) - MAX_PRINTED_HITS} more hits truncated)")
    print(f"files_scanned: {len(rels)}")
    print(f"files_with_han: {len(files_with_han)}")
    print(f"han_hits: {len(hits)}")
    if read_errors:
        print(f"files_unreadable: {len(read_errors)}", file=sys.stderr)
    if allowlist_errors:
        print(f"allowlist_errors: {len(allowlist_errors)}", file=sys.stderr)
    return 1 if (hits or read_errors or allowlist_errors) else 0


if __name__ == "__main__":
    sys.exit(main())
