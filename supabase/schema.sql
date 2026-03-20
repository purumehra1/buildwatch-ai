-- BuildWatch AI — Supabase Schema

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  developer_name TEXT,
  location TEXT,
  city TEXT,
  lat DECIMAL,
  lng DECIMAL,
  total_units INTEGER,
  rera_id TEXT UNIQUE,
  start_date DATE,
  expected_completion DATE,
  current_stage TEXT CHECK (current_stage IN ('foundation','structure','cladding','finishing','completed')),
  progress_pct INTEGER DEFAULT 0,
  risk_score INTEGER DEFAULT 0,
  delay_probability DECIMAL DEFAULT 0,
  status TEXT CHECK (status IN ('on_track','delayed','critical','stalled')) DEFAULT 'on_track',
  image_url TEXT,
  price_range TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Progress History (satellite snapshots)
CREATE TABLE progress_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  recorded_at DATE NOT NULL,
  progress_pct INTEGER,
  stage TEXT,
  satellite_image_url TEXT,
  image_hash TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alerts
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  severity TEXT CHECK (severity IN ('info','warning','critical')) NOT NULL,
  title TEXT NOT NULL,
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Project Subscriptions
CREATE TABLE user_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  plan TEXT CHECK (plan IN ('basic','premium','legal')) DEFAULT 'basic',
  subscribed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, project_id)
);

-- Reports
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  report_type TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending','generating','ready','failed')) DEFAULT 'pending',
  download_url TEXT,
  page_count INTEGER,
  file_size_bytes BIGINT,
  blockchain_hash TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Developer Profiles (for NLP risk scores)
CREATE TABLE developer_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  risk_score INTEGER DEFAULT 50,
  total_projects INTEGER DEFAULT 0,
  completed_projects INTEGER DEFAULT 0,
  stalled_projects INTEGER DEFAULT 0,
  avg_delay_months DECIMAL DEFAULT 0,
  rera_violations INTEGER DEFAULT 0,
  court_cases INTEGER DEFAULT 0,
  financial_health TEXT CHECK (financial_health IN ('strong','stable','weak','distressed')) DEFAULT 'stable',
  last_analyzed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own alerts" ON alerts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users see own subscriptions" ON user_projects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users manage own subscriptions" ON user_projects FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users see own reports" ON reports FOR SELECT USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_city ON projects(city);
CREATE INDEX idx_alerts_user ON alerts(user_id);
CREATE INDEX idx_alerts_project ON alerts(project_id);
CREATE INDEX idx_progress_project ON progress_history(project_id, recorded_at);
