CREATE TABLE IF NOT EXISTS employees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  department VARCHAR(100),
  role VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS software (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  vendor VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS access_map (
  id SERIAL PRIMARY KEY,
  employee_id INT REFERENCES employees(id),
  software_id INT REFERENCES software(id),
  access_level VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS anomaly_flags (
  id SERIAL PRIMARY KEY,
  employee_id INT REFERENCES employees(id),
  software_id INT REFERENCES software(id),
  reason TEXT,
  flagged_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS review_cycles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  start_date DATE,
  end_date DATE,
  status VARCHAR(50) DEFAULT 'pending'
);
