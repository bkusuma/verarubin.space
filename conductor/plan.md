# Site Optimization and Refactoring Plan

## Background & Motivation

The user requested a comprehensive, multi-stage optimization and refactoring pass for the `verarubin.space` dark-matter archive site. The objective is to produce a beautiful, highly accessible, and exceptionally performant user experience that aligns strictly with the project's design framework (`.impeccable.md`). The plan follows a phased interactive pipeline to ensure stability and isolate changes safely.

## Scope & Impact

This process will touch CSS architecture, HTML semantics, UI component design, and core performance metrics. We will prioritize identifying and patching bugs and security vulnerabilities early and throughout the phases to avoid breaking changes.

## Proposed Solution: Phased Implementation Plan

### Phase 1: Foundation & Audit

1. **Audit Execution:** Activate the `audit` skill. Analyze the codebase for Anti-Patterns, A11y, Performance, Theming, and Responsive Design issues.
2. **Issue Resolution:** Systematically fix every issue raised in the audit report.
3. **Security/Bugs:** Prioritize any found security flaws or structural bugs, introducing necessary tests or validations.
4. **Checkpoint:** Verify site compiles and commit (`chore: Phase 1 - Audit & Foundation fixes`).

### Phase 2: Design Framework Implementation

1. **Token Integration:** Ensure all components strictly use the tokens defined in `.impeccable.md` (e.g., true black backgrounds, deep graphite surfaces, copper orange accents, system serif/sans fonts).
2. **Framework Rules:** Verify zero unnecessary JS, one strong idea per section, visible citations, and simple English.
3. **Checkpoint:** Visual review and commit (`feat: Phase 2 - Design Framework implementation`).

### Phase 3: The Impeccable Pass

1. **Harden:** Activate `harden`. Improve edge case management, text overflow, and error resilience.
2. **Optimize:** Activate `optimize`. Audit and fix rendering performance, bundle size, and image loading.
3. **Normalize:** Activate `normalize`. Ensure visual consistency across all components.
4. **Clarify:** Activate `clarify`. Refine UX copy and microcopy.
5. **Checkpoint:** Verify site integrity and commit (`refactor: Phase 3 - Harden, Optimize, Normalize, Clarify`).

### Phase 4: CSS Clarity & HTML Efficiency

1. **CSS Refactoring:** Clean up `src/styles/**/*.css` and component-level styles. Ensure maximum clarity, minimal redundancy, and correct usage of LightningCSS.
2. **HTML Semantics:** Review Astro components for efficient, semantic markup (e.g., proper landmark usage, removing `<div>` soup).
3. **Checkpoint:** Run automated linters/formatters and commit (`refactor: Phase 4 - CSS clarity and HTML efficiency`).

### Phase 5: DevTools, A11y, and Performance Polish

1. **Live Inspection:** Start the local dev/preview server.
2. **A11y & DevTools:** Activate `chrome-devtools` and `a11y-debugging`. Perform runtime accessibility audits, fixing any dynamic or ARIA issues detected in the browser.
3. **Polish:** Activate `polish`. Perform a final quality pass on alignment, spacing, and micro-details.
4. **LCP Optimization:** Activate `debug-optimize-lcp`. Analyze the trace and ensure the Largest Contentful Paint is thoroughly optimized.
5. **Final Checkpoint:** Ensure no breaking changes occurred throughout the pipeline and commit (`perf: Phase 5 - Final Polish and LCP Optimization`).

## Verification

- Local dev builds (`npm run build`).
- Lint checks (`npm run check`).
- Live testing via Chrome DevTools and Lighthouse for performance and A11y.

## Migration & Rollback

- Since this is executed in discrete phases with Git commits at each checkpoint, any phase that introduces an error can be easily rolled back via `git revert` or `git reset` without affecting the progress made in earlier phases.
