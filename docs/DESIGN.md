# Command Center v2 — Design Specification
**Version:** 2.1 | **Theme:** Light Professional | **Date:** March 19, 2026

---

## Design Philosophy

Professional, clean, easy on the eyes. Not corporate-boring, not overly minimal. 
**Reference:** Economist × Monocle — sophisticated, editorial, cultured.

---

## Color System (Light Theme)

```css
:root {
  /* Backgrounds */
  --bg-page: #fafafa;           /* Main page background */
  --bg-card: #ffffff;           /* Card backgrounds */
  --bg-elevated: #f5f5f5;       /* Elevated sections, hover states */
  --bg-sidebar: #f0f0f0;        /* Sidebar panels */
  
  /* Borders */
  --border: #e5e5e5;            /* Standard borders */
  --border-light: #f0f0f0;      /* Subtle dividers */
  
  /* Text */
  --text-primary: #1a1a1a;      /* Headings, important text */
  --text-secondary: #525252;    /* Body text */
  --text-muted: #737373;        /* Labels, timestamps */
  --text-placeholder: #a3a3a3;  /* Empty states */
  
  /* Accents */
  --accent: #2563eb;            /* Primary actions, links */
  --accent-hover: #1d4ed8;      /* Hover state */
  
  /* Status Colors */
  --success: #16a34a;           /* Healthy, done */
  --success-bg: #dcfce7;        /* Success backgrounds */
  --warning: #ca8a04;           /* Warning, attention */
  --warning-bg: #fef9c3;        /* Warning backgrounds */
  --danger: #dc2626;            /* Errors, critical */
  --danger-bg: #fee2e2;         /* Error backgrounds */
  --info: #0891b2;              /* Info, neutral */
  --info-bg: #cffafe;           /* Info backgrounds */
}
```

---

## Typography

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

/* Scale */
--text-xs: 11px;      /* Labels, badges */
--text-sm: 13px;      /* Secondary text */
--text-base: 14px;    /* Body text */
--text-md: 16px;      /* Card titles */
--text-lg: 20px;      /* Section headers */
--text-xl: 24px;      /* Page title */

/* Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Line heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
```

---

## Layout

### Page Structure

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (64px)                                                   │
│ [Logo] Command Center    [Date]    [Status Badge] [Refresh]    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  LEFT SIDEBAR    │         CENTER KANBAN        │  RIGHT PANEL │
│  (280px fixed)   │         (flexible)           │  (240px)     │
│                  │                              │              │
│  ┌────────────┐  │  ┌─────┬─────┬─────┬─────┐   │  ┌────────┐  │
│  │ SYSTEM     │  │  │ Col │ Col │ Col │ Col │   │  │ COST   │  │
│  │ HEALTH     │  │  │ 1   │ 2   │ 3   │ 4   │   │  │ BURN   │  │
│  ├────────────┤  │  └─────┴─────┴─────┴─────┘   │  ├────────┤  │
│  │ AGENT      │  │                              │  │ TODAY  │  │
│  │ STATUS     │  │  Cards with time tracking    │  │ MONTH  │  │
│  ├────────────┤  │                              │  └────────┘  │
│  │ CRON       │  │                              │              │
│  │ HEALTH     │  │                              │              │
│  ├────────────┤  │                              │              │
│  │ DOC DRIFT  │  │                              │              │
│  │ ALERTS     │  │                              │              │
│  └────────────┘  │                              │              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Spacing Scale

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
```

---

## Components

### Card

```css
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-light);
}

.card-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 8px;
}
```

### Status Indicators

```css
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.status-healthy { background: var(--success); }
.status-warning { background: var(--warning); }
.status-error   { background: var(--danger); }
.status-placeholder { background: var(--text-placeholder); }

/* Badge variants */
.badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
}

.badge-healthy { background: var(--success-bg); color: var(--success); }
.badge-warning { background: var(--warning-bg); color: var(--warning); }
.badge-error   { background: var(--danger-bg); color: var(--danger); }
```

### Metric Row

```css
.metric {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-light);
}

.metric:last-child {
  border-bottom: none;
}

.metric-label {
  color: var(--text-secondary);
  font-size: var(--text-sm);
}

.metric-value {
  font-weight: var(--font-semibold);
  font-size: var(--text-sm);
}
```

### Kanban Column

```css
.kanban-column {
  background: var(--bg-sidebar);
  border-radius: 12px;
  padding: 12px;
  min-width: 280px;
  max-width: 280px;
}

.kanban-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-light);
}

.kanban-title {
  font-weight: var(--font-semibold);
  font-size: var(--text-sm);
}

.kanban-count {
  background: var(--bg-elevated);
  padding: 2px 8px;
  border-radius: 12px;
  font-size: var(--text-xs);
  color: var(--text-muted);
}
```

### Kanban Card

```css
.kanban-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 8px;
  cursor: grab;
  transition: all 0.2s;
}

.kanban-card:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  border-color: var(--accent);
}

.kanban-card.blocked {
  border-left: 3px solid var(--danger);
  background: var(--danger-bg);
}

.card-priority {
  display: inline-flex;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
}

.priority-p0 { background: var(--danger-bg); color: var(--danger); }
.priority-p1 { background: var(--warning-bg); color: var(--warning); }
.priority-p2 { background: var(--bg-elevated); color: var(--text-secondary); }
```

### Progress Bar

```css
.progress-container {
  height: 6px;
  background: var(--bg-elevated);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.progress-fill.warning { background: var(--warning); }
.progress-fill.danger  { background: var(--danger); }
```

---

## Sections

### 1. System Health Panel (Left Sidebar)

**Content:**
- Agent status list (11 agents)
- Cron job health (28 jobs)
- Doc drift alerts

**Style:** Compact cards, status dots, minimal padding.

### 2. Kanban Board (Center)

**Content:**
- 6 columns: Backlog → Ready → Designing → Building → Review → Done
- Cards with: Title, owner, project, time tracking, priority

**Style:** Horizontal scroll, column headers with counts, draggable cards.

### 3. Cost Widget (Right Panel)

**Content:**
- Today: $X / Y calls
- Average daily/weekly
- Monthly progress bar
- Spike alerts
- Top services breakdown

**Style:** Large numbers for today, progress bar for monthly, compact list for services.

---

## Responsive Behavior

```css
/* Desktop (default): 3-column layout */

/* Tablet (< 1024px): Hide right panel */
@media (max-width: 1024px) {
  .right-panel { display: none; }
}

/* Mobile (< 768px): Stack everything */
@media (max-width: 768px) {
  .sidebar { display: none; }
  .kanban { 
    flex-direction: column;
    overflow-x: hidden;
  }
}
```

---

## Animation & Transitions

```css
/* Card hover */
transition: box-shadow 0.2s, border-color 0.2s;

/* Drag and drop */
transition: transform 0.2s, opacity 0.2s;

/* Progress bars */
transition: width 0.3s ease;

/* Page load */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.card {
  animation: fadeIn 0.3s ease-out;
}
```

---

## Implementation Notes

1. **Use Tailwind CSS** with custom config extending these values
2. **Font:** Inter from Google Fonts or Next.js font optimization
3. **Icons:** Lucide React (consistent, clean)
4. **Charts:** Keep it simple — progress bars over complex charts for MVP
5. **Drag/drop:** @hello-pangea/dnd (already integrated)

---

## Success Criteria

- [ ] Light theme is easy on eyes (no pure white backgrounds, use #fafafa)
- [ ] Cards have subtle shadows and hover states
- [ ] Status indicators are clear and consistent
- [ ] Typography has clear hierarchy
- [ ] Spacing feels intentional (not cramped, not loose)
- [ ] Matches the professional quality of v1 dark theme
