-- PostgreSQL Docker Initialization Script
-- This script runs when the PostgreSQL container starts for the first time

-- Create additional databases
CREATE DATABASE zapptrax_cms;
CREATE DATABASE zapptrax_test;

-- Grant privileges to the main user
GRANT ALL PRIVILEGES ON DATABASE zapptrax_db TO zapptrax;
GRANT ALL PRIVILEGES ON DATABASE zapptrax_cms TO zapptrax;
GRANT ALL PRIVILEGES ON DATABASE zapptrax_test TO zapptrax;

-- Connect to main database and set up extensions
\c zapptrax_db;

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "fuzzystrmatch";
CREATE EXTENSION IF NOT EXISTS "btree_gin";
CREATE EXTENSION IF NOT EXISTS "btree_gist";

-- Create custom types and functions that might be needed
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Connect to CMS database and set up extensions
\c zapptrax_cms;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Connect to test database and set up extensions
\c zapptrax_test;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "fuzzystrmatch";

-- Create a maintenance user for automated tasks
CREATE USER zapptrax_maintenance WITH PASSWORD 'maintenance_pass_123';
GRANT CONNECT ON DATABASE zapptrax_db TO zapptrax_maintenance;
GRANT CONNECT ON DATABASE zapptrax_cms TO zapptrax_maintenance;
GRANT CONNECT ON DATABASE zapptrax_test TO zapptrax_maintenance;

-- Set up basic configuration
ALTER SYSTEM SET shared_preload_libraries = 'pg_stat_statements';
ALTER SYSTEM SET log_statement = 'mod';
ALTER SYSTEM SET log_min_duration_statement = 1000;
ALTER SYSTEM SET checkpoint_completion_target = 0.9;
ALTER SYSTEM SET wal_buffers = '16MB';
ALTER SYSTEM SET default_statistics_target = 100;

-- Reload configuration
SELECT pg_reload_conf();