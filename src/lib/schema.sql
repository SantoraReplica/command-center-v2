CREATE TABLE IF NOT EXISTS kanban_cards (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    owner TEXT,
    project TEXT,
    milestone TEXT,
    column TEXT NOT NULL DEFAULT 'backlog',
    estimated_hours REAL,
    actual_hours REAL DEFAULT 0,
    estimated_cost REAL,
    actual_cost REAL DEFAULT 0,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    blocked BOOLEAN DEFAULT 0,
    blocked_reason TEXT,
    source TEXT,
    source_id TEXT,
    notion_page_id TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blockers (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    source TEXT NOT NULL,
    message TEXT NOT NULL,
    raw_error TEXT,
    translated_error TEXT,
    suggested_fix TEXT,
    auto_retry_count INTEGER DEFAULT 0,
    resolved BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS time_entries (
    id TEXT PRIMARY KEY,
    card_id TEXT REFERENCES kanban_cards(id),
    agent TEXT,
    started_at TIMESTAMP,
    ended_at TIMESTAMP,
    duration_minutes INTEGER,
    cost_usd REAL
);

CREATE TABLE IF NOT EXISTS estimation_accuracy (
    task_type TEXT PRIMARY KEY,
    total_tasks INTEGER DEFAULT 0,
    avg_accuracy REAL DEFAULT 1.0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sync_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    last_notion_sync TIMESTAMP,
    last_blocker_check TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_cards_column ON kanban_cards(column);
CREATE INDEX IF NOT EXISTS idx_cards_project ON kanban_cards(project);
CREATE INDEX IF NOT EXISTS idx_blockers_resolved ON blockers(resolved);
