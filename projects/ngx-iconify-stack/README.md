<div align="center">

# ✨ ngx-iconify-stack

![ngx-iconify-stack banner](https://raw.githubusercontent.com/WanderleeDev/ngx-iconify-stack/main/projects/docs/public/banner.png)

**A lightweight, SSR-safe Angular wrapper for Iconify.**  
Driven by signals, with offline icon subsetting and zero runtime overhead.

[![npm version](https://img.shields.io/npm/v/ngx-iconify-stack.svg?style=flat-square&color=3b82f6)](https://www.npmjs.com/package/ngx-iconify-stack)
[![license](https://img.shields.io/github/license/WanderleeDev/ngx-iconify-stack.svg?style=flat-square&color=3b82f6)](https://github.com/WanderleeDev/ngx-iconify-stack/blob/main/LICENSE)
[![angular](https://img.shields.io/badge/angular-v20+-dd0031.svg?style=flat-square&logo=angular)](https://angular.dev/)
[![signals](https://img.shields.io/badge/signals-powered-a78bfa.svg?style=flat-square)](https://angular.dev/guide/signals)
[![SSR](https://img.shields.io/badge/SSR-ready-4ade80.svg?style=flat-square)](https://angular.dev/guide/ssr)
[![AI Skill](https://img.shields.io/badge/AI%20Skill-ready-6366f1.svg?style=flat-square)](#-ai-code-assistants-integration)

[📦 npm](https://www.npmjs.com/package/ngx-iconify-stack) · [📖 Docs](https://ngx-iconify-stack-docs.wanderlee.site/) · [⭐ Star on GitHub](https://github.com/WanderleeDev/ngx-iconify-stack) · [🔤 Iconify](https://iconify.design)

</div>

---

## 🚀 Quick Start (CDN — 3 steps)

### 1. Install

```bash
ng add ngx-iconify-stack
```

### 2. Register the provider

Automatically configured by `ng add`. Or manually:

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideIconifyStack } from 'ngx-iconify-stack';

export const appConfig: ApplicationConfig = {
  providers: [provideIconifyStack()],
};
```

### 3. Use any icon

```typescript
import { NgxIconify } from 'ngx-iconify-stack';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgxIconify],
  template: `<ngx-iconify icon="mdi:home" [size]="24" />`,
})
export class HeaderComponent {}
```

That's it — icons resolve from the Iconify CDN automatically.

> [!TIP]
> **Using Bun?** `ng add` isn't supported. Use the manual two-step:
> ```bash
> bun add ngx-iconify-stack
> ng generate ngx-iconify-stack:ng-add
> ```
> **Using Nx?** `nx add ngx-iconify-stack` then `nx g ngx-iconify-stack:ng-add --project <app-name>`

---

## 🧩 Component Inputs

| Input        | Type                           | Description                                              |
| ------------ | ------------------------------ | -------------------------------------------------------- |
| `icon`       | `string`                       | Iconify icon name, e.g. `"mdi:home"` (**required**)      |
| `size`       | `number \| string`             | Shorthand for both width and height                      |
| `width`      | `number \| string`             | Explicit width (overrides `size`)                        |
| `height`     | `number \| string`             | Explicit height (overrides `size`)                       |
| `color`      | `string`                       | CSS color for the icon                                   |
| `class`      | `string`                       | CSS class added to the rendered icon element             |
| `inline`     | `boolean`                      | Align icon to the text baseline                          |

**Advanced (CDN fallback only):** `mode`, `forceCdn`, `noObserver` — see [Advanced](#-advanced) below.

---

## 🌐 How It Works

```
icon="mdi:home"
      │
      ▼
┌─ in offlineCollections? ─┐
│      └────────┬─────────┘
│               │
┌▼──────────────▼────────────────────────┐
│  Yes → inline <svg> (SSR-safe)        │
│  No  → <iconify-icon> from CDN        │
└────────────────────────────────────────┘
```

- **CDN mode (default):** All icons resolve via the `<iconify-icon>` web component from the Iconify CDN. Zero build config.
- **Offline mode (opt-in):** Scan templates to bundle only used icons as inline SVGs for SSR. See [Advanced: SSR Optimization](#-advanced-ssr-optimization).

---

## 📦 Delivery Modes

`ng add ngx-iconify-stack` asks how icons should be loaded. You can also pass the flag explicitly:

```bash
ng add ngx-iconify-stack --mode cdn        # default
ng add ngx-iconify-stack --mode autohost   # offline SSR subset
```

| Mode         | Subset file | `prebuild` wiring | `@iconify-json/*` deps | Provider call                             |
| ------------ | ----------- | ----------------- | ---------------------- | ----------------------------------------- |
| **`cdn`** (default) | ❌ none | ❌ none | ❌ none | `provideIconifyStack()`                        |
| **`autohost`** | ✅ generates `src/ngx-iconify/icon-subset.ts` | ✅ wires `generate-icons` into `prebuild` | ✅ added + installed | `provideIconifyStack({ offlineCollections: iconSubset })` |

Switching modes later is idempotent — just re-run `ng add` with the other `--mode`.

---

## 🔧 Advanced: SSR Optimization (Offline Subset)

For SSR apps that want zero runtime network requests, generate a local icon subset:

```bash
ng generate ngx-iconify-stack:generate-icon-subset --project <project-name>
# or, if wired by autohost mode:
npm run ngx-iconify-stack:generate-icons
```

Then register it:

```typescript
import { provideIconifyStack } from 'ngx-iconify-stack';
import { iconSubset } from './ngx-iconify/icon-subset';

export const appConfig: ApplicationConfig = {
  providers: [provideIconifyStack({ offlineCollections: iconSubset })],
};
```

### Dynamic icons

The scanner only captures **static template literals** (`icon="mdi:home"`). Icons from signals/services aren't scanned. To include them in the subset:

```bash
ng g ngx-iconify-stack:add-icon --project <project-name> --icon mdi:home
```

Or declare them in `src/ngx-iconify/icon-manifest.ts` (`dynamicSubsetIcons`).

### Scanner limitations

- Only captures `icon="prefix:name"` and `icon: 'prefix:name'` in TypeScript files.
- Does **not** capture `[icon]="variable"` or dynamic bindings.
- Scans all `.ts`/`.html` under `src/`, including spec files — test-only icons may leak into the subset.

---

## 🔧 Advanced: Component Inputs (CDN-only)

These inputs only affect the `<iconify-icon>` web component fallback:

| Input        | Type                                   | Description                                         |
| ------------ | -------------------------------------- | --------------------------------------------------- |
| `mode`       | `"svg" \| "bg" \| "mask" \| "style"`   | Rendering mode for the web component                |
| `forceCdn`   | `boolean`                              | Force CDN resolution, skip offline subset           |
| `noObserver` | `boolean`                              | Disable lazy rendering on scroll                    |

---

## 🤖 AI Code Assistants Integration

`ng add` can generate a `SKILL.md` for AI coding assistants (Claude, Cursor, Copilot, etc.). It encodes usage patterns so your AI agent works with the library correctly.

The generated skill ships three **read-only catalog schematics** to prevent icon hallucination:

| Schematic      | Command                                                                 | Purpose                                              |
| -------------- | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| `list-sets`    | `ng g ngx-iconify-stack:list-sets --project <name> [--search <term>]`   | Lists real Iconify sets from the catalog              |
| `validate-set` | `ng g ngx-iconify-stack:validate-set --project <name> --prefix <prefix>` | Confirms a set exists and prints metadata            |
| `validate-icon` | `ng g ngx-iconify-stack:validate-icon --project <name> --icon <prefix>:<name>` | Validates icon references exist                    |

All three are read-only: they read `node_modules/@iconify/collections`, never write files, never hit the network.

---

## 🤝 Contributing & Issues

Contributions are welcome! Report bugs or request features on [GitHub Issues](https://github.com/WanderleeDev/ngx-iconify-stack/issues).

For local development guidelines, refer to the workspace [README](../../README.md).

---

## 📄 License

[MIT](https://github.com/WanderleeDev/ngx-iconify-stack/blob/main/LICENSE)
