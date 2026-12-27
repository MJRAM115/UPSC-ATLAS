CREATE TABLE IF NOT EXISTS study_state (
  user_id TEXT NOT NULL,
  project TEXT NOT NULL,
  version INTEGER NOT NULL,
  payload TEXT NOT NULL,
  PRIMARY KEY (user_id, project)
);
