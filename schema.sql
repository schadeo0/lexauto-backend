-- Create tables for LexAuto

-- Mandanten (Clients/Müvekkiller)
CREATE TABLE IF NOT EXISTS mandanten (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Akten (Cases/Dosyalar)
CREATE TABLE IF NOT EXISTS akten (
  id SERIAL PRIMARY KEY,
  mandant_id INTEGER REFERENCES mandanten(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'open',
  urgency INTEGER DEFAULT 1,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Belgeler (Documents/Belgeler)
CREATE TABLE IF NOT EXISTS belgeler (
  id SERIAL PRIMARY KEY,
  akten_id INTEGER REFERENCES akten(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  file_path TEXT,
  ai_analysis TEXT,
  extracted_deadlines TEXT,
  file_type VARCHAR(50),
  file_size INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Gmail Integration (Emails)
CREATE TABLE IF NOT EXISTS emails (
  id SERIAL PRIMARY KEY,
  mandant_id INTEGER REFERENCES mandanten(id) ON DELETE CASCADE,
  akten_id INTEGER REFERENCES akten(id) ON DELETE CASCADE,
  from_email VARCHAR(255),
  to_email VARCHAR(255),
  subject VARCHAR(255),
  body TEXT,
  email_date TIMESTAMP,
  gmail_id VARCHAR(255) UNIQUE,
  processed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- AI Analysis Results
CREATE TABLE IF NOT EXISTS ai_analysis (
  id SERIAL PRIMARY KEY,
  belgeler_id INTEGER REFERENCES belgeler(id) ON DELETE CASCADE,
  legal_issues TEXT,
  deadlines TEXT,
  summary TEXT,
  confidence FLOAT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_mandanten_email ON mandanten(email);
CREATE INDEX idx_akten_mandant_id ON akten(mandant_id);
CREATE INDEX idx_akten_status ON akten(status);
CREATE INDEX idx_belgeler_akten_id ON belgeler(akten_id);
CREATE INDEX idx_emails_mandant_id ON emails(mandant_id);
CREATE INDEX idx_emails_akten_id ON emails(akten_id);
