# Tailwind v4 + OKLCH Design System Template

This repository configures a dark-first, professional SaaS dashboard design system using **Tailwind CSS v4** and **OKLCH color space** variables mapped to **shadcn/ui**.

Use the reference templates in this README to port this exact design system to other projects.

---

## 📋 Copy-Paste Prompt for Other Projects
Copy and run this prompt in another agent session to instantly set up this layout and theme:

```text
Configure the global color palette, border radius scale, and shadcn alignment for this Next.js + Tailwind v4 project.

Structure of globals.css must be:

@import "tailwindcss";

@theme {
  --font-sans: var(--font-plus-jakarta);
  --font-heading: var(--font-plus-jakarta);

  --color-background:         oklch(0.21 0.01 260);
  --color-surface:            oklch(0.26 0.01 260);
  --color-surface-raised:     oklch(0.31 0.01 260);
  --color-border:             oklch(0.37 0.01 260);

  --color-foreground:         oklch(0.98 0.00 0);
  --color-foreground-muted:   oklch(0.60 0.01 260);
  --color-foreground-subtle:  oklch(0.47 0.01 260);

  --color-primary:            oklch(0.60 0.19 264);
  --color-primary-hover:      oklch(0.53 0.19 264);
  --color-primary-foreground: oklch(1.00 0.00 0);
  --color-primary-subtle:     oklch(0.60 0.19 264 / 10%);

  --color-success:            oklch(0.72 0.17 145);
  --color-success-subtle:     oklch(0.72 0.17 145 / 10%);
  --color-error:              oklch(0.65 0.22 25);
  --color-error-subtle:       oklch(0.65 0.22 25 / 10%);
  --color-warning:            oklch(0.82 0.15 75);
  --color-warning-subtle:     oklch(0.82 0.15 75 / 10%);
  --color-info:               oklch(0.72 0.15 215);
  --color-info-subtle:        oklch(0.72 0.15 215 / 10%);

  --color-ai-accent:          oklch(0.68 0.18 295);
  --color-ai-accent-subtle:   oklch(0.68 0.18 295 / 10%);

  --color-input-bg:           oklch(0.26 0.01 260);
  --color-input-border:       oklch(0.37 0.01 260);

  --radius-sm:   4px;
  --radius-md:   6px;
  --radius-base: 8px;
  --radius-lg:   10px;
  --radius-none: 0px;
}

@layer base {
  :root {
    --background:          var(--color-background);
    --foreground:          var(--color-foreground);
    --card:                var(--color-surface);
    --card-foreground:     var(--color-foreground);
    --popover:             var(--color-surface-raised);
    --popover-foreground:  var(--color-foreground);
    --primary:             var(--color-primary);
    --primary-foreground:  var(--color-primary-foreground);
    --secondary:           var(--color-surface-raised);
    --secondary-foreground:var(--color-foreground);
    --muted:               var(--color-surface-raised);
    --muted-foreground:    var(--color-foreground-muted);
    --accent:              var(--color-surface-raised);
    --accent-foreground:   var(--color-foreground);
    --destructive:         var(--color-error);
    --border:              var(--color-border);
    --input:               var(--color-input-bg);
    --ring:                var(--color-primary);
    --radius:              var(--radius-base);
  }
}

Ensure that no components contain hardcoded Tailwind color palette classes (like bg-slate-800) or hardcoded border-radius sizes (like rounded-xl). Update components to strictly use semantic variable classes (bg-background, text-foreground-muted, rounded-base, etc.).
```

---

## 🎨 Global Styles Configuration (`globals.css`)

Here is the exact reference template for `globals.css` with comments outlining core design variables and semantic mappings:

```css
/*
Usage Rules:
1. Never use raw Tailwind palette classes (bg-slate-800, text-zinc-400, text-indigo-500 etc.) directly in any component file.
2. Always use semantic variable classes (bg-background, text-foreground-muted, bg-primary, bg-success-subtle etc.).
3. For opacity adjustments use Tailwind slash syntax on the semantic class e.g. bg-primary/20 — not a raw color.
4. The diff viewer's green/red line highlights must use --color-success and --color-error, not raw green/red classes.
*/

@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme {
  --font-sans: var(--font-plus-jakarta);
  --font-heading: var(--font-plus-jakarta);

  /* Color Palette (OKLCH Format) */
  --color-background:         oklch(0.21 0.01 260); /* Deep dark slate bg */
  --color-surface:            oklch(0.26 0.01 260); /* Card/Panel bg */
  --color-surface-raised:     oklch(0.31 0.01 260); /* Modal/Dropdown bg */
  --color-border:             oklch(0.37 0.01 260); /* Standard border color */

  --color-foreground:         oklch(0.98 0.00 0);   /* Primary text color */
  --color-foreground-muted:   oklch(0.60 0.01 260); /* Muted helper text */
  --color-foreground-subtle:  oklch(0.47 0.01 260); /* Placeholders / disabled text */

  --color-primary:            oklch(0.60 0.19 264); /* Indigo Brand Accent */
  --color-primary-hover:      oklch(0.53 0.19 264);
  --color-primary-foreground: oklch(1.00 0.00 0);
  --color-primary-subtle:     oklch(0.60 0.19 264 / 10%);

  --color-success:            oklch(0.72 0.17 145);
  --color-success-subtle:     oklch(0.72 0.17 145 / 10%);
  --color-error:              oklch(0.65 0.22 25);
  --color-error-subtle:       oklch(0.65 0.22 25 / 10%);
  --color-warning:            oklch(0.82 0.15 75);
  --color-warning-subtle:     oklch(0.82 0.15 75 / 10%);
  --color-info:               oklch(0.72 0.15 215);
  --color-info-subtle:        oklch(0.72 0.15 215 / 10%);

  --color-ai-accent:          oklch(0.68 0.18 295); /* For machine-generated content overlays */
  --color-ai-accent-subtle:   oklch(0.68 0.18 295 / 10%);

  --color-input-bg:           oklch(0.26 0.01 260);
  --color-input-border:       oklch(0.37 0.01 260);

  /* Precise Border Radius Scale */
  --radius-sm:   4px;   /* Tooltips, badges */
  --radius-md:   6px;   /* Tags, pills, status badges */
  --radius-base: 8px;   /* Buttons, inputs, modals, standard cards */
  --radius-lg:   10px;  /* Dialogs, major dashboard cards */
  --radius-none: 0px;   /* Drawer corners, viewport edge alignment */

  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
}

@layer base {
  :root {
    /* Map Tailwind OKLCH variables to shadcn/ui components */
    --background:          var(--color-background);
    --foreground:          var(--color-foreground);
    --card:                var(--color-surface);
    --card-foreground:     var(--color-foreground);
    --popover:             var(--color-surface-raised);
    --popover-foreground:  var(--color-foreground);
    --primary:             var(--color-primary);
    --primary-foreground:  var(--color-primary-foreground);
    --secondary:           var(--color-surface-raised);
    --secondary-foreground:var(--color-foreground);
    --muted:               var(--color-surface-raised);
    --muted-foreground:    var(--color-foreground-muted);
    --accent:              var(--color-surface-raised);
    --accent-foreground:   var(--color-foreground);
    --destructive:         var(--color-error);
    --border:              var(--color-border);
    --input:               var(--color-input-bg);
    --ring:                var(--color-primary);
    --radius:              var(--radius-base);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    min-height: 100%;
    font-family: var(--font-sans), ui-sans-serif, system-ui, sans-serif;
    color: var(--foreground);
    background-color: var(--background);
  }

  body {
    min-height: 100vh;
    margin: 0;
    background-color: var(--background);
    color: var(--foreground);
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-image: radial-gradient(circle at top left, rgba(148, 163, 184, 0.02), transparent 35%),
      radial-gradient(circle at bottom right, rgba(11, 15, 25, 0.4), transparent 45%);
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
}

/* Light mode overrides — not implemented yet
.light {

}
*/
```

---

## 🛠️ Semantic Color Component Implementation Reference

### 1. Button Component (`Button.tsx`)
```tsx
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-base border border-transparent bg-clip-padding text-sm font-semibold transition-all duration-200 outline-none select-none focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 aria-invalid:border-error aria-invalid:ring-3 aria-invalid:ring-error/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-sm",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:opacity-95 shadow-md",
        outline: "border border-border bg-transparent text-foreground hover:bg-surface-raised",
        secondary: "bg-surface border border-border/80 text-foreground hover:bg-surface-raised",
        ghost: "text-foreground-muted hover:bg-surface hover:text-foreground",
        destructive: "bg-error/10 text-error hover:bg-error/20 focus-visible:border-error/40 focus-visible:ring-error/20",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 gap-2 px-5",
        xs: "h-8 gap-1 rounded-md px-3 text-xs",
        sm: "h-9.5 gap-1.5 rounded-md px-4 text-sm",
        lg: "h-12.5 gap-2 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

### 2. Input Component (`Input.tsx`)
```tsx
function Input({ className, type, label, placeholder, error, id, ...props }) {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="block text-sm font-medium text-foreground-muted">
          {label}
        </label>
      )}

      <input
        className={cn(
          "w-full min-w-0 rounded-base border border-input-border bg-input-bg/60 px-4 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle transition-all duration-200 outline-none hover:border-border focus:border-primary focus:bg-input-bg focus:ring-4 focus:ring-primary/10 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error/60 aria-invalid:ring-4 aria-invalid:ring-error/10",
          className
        )}
        {...props}
      />
    </div>
  )
}
```
