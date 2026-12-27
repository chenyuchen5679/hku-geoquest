CREATE TABLE players (
  uid TEXT PRIMARY KEY NOT NULL,
  nickname TEXT NOT NULL,
  handle TEXT UNIQUE NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE active_games (
  uid TEXT PRIMARY KEY NOT NULL REFERENCES players(uid) ON DELETE CASCADE,
  token TEXT NOT NULL,
  revision INTEGER NOT NULL,
  run TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE personal_bests (
  uid TEXT NOT NULL REFERENCES players(uid) ON DELETE CASCADE,
  mode TEXT NOT NULL CHECK (mode IN ('campus','food')),
  points INTEGER NOT NULL CHECK (points BETWEEN 0 AND 5000),
  elapsed INTEGER NOT NULL,
  achieved INTEGER NOT NULL,
  PRIMARY KEY(uid,mode)
);
--> statement-breakpoint
CREATE INDEX leaderboard ON personal_bests(mode,points DESC,elapsed,achieved);
