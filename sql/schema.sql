CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  stripe_event_id TEXT UNIQUE NOT NULL,
  session_id TEXT,
  email TEXT,
  amount NUMERIC(12,2),
  currency TEXT,
  status TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE failed_jobs (
  id SERIAL PRIMARY KEY,
  workflow TEXT,
  node TEXT,
  error TEXT,
  execution_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);