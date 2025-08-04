-- ZappTrax Database Initialization Script
-- Create additional databases for CMS
CREATE DATABASE IF NOT EXISTS zapptrax_cms;
GRANT ALL PRIVILEGES ON DATABASE zapptrax_cms TO zapptrax;

-- Create extensions for the main database
\c zapptrax_db;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable full-text search
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Enable fuzzy string matching
CREATE EXTENSION IF NOT EXISTS "fuzzystrmatch";

-- Create indexes for better performance
DO $$
BEGIN
    -- Users table indexes
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_users_email') THEN
        CREATE INDEX CONCURRENTLY idx_users_email ON users(email);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_users_role') THEN
        CREATE INDEX CONCURRENTLY idx_users_role ON users(role);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_users_region') THEN
        CREATE INDEX CONCURRENTLY idx_users_region ON users(region);
    END IF;
    
    -- Careers table indexes
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_careers_category') THEN
        CREATE INDEX CONCURRENTLY idx_careers_category ON careers(category);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_careers_regions') THEN
        CREATE INDEX CONCURRENTLY idx_careers_regions ON careers USING GIN(regions);
    END IF;
    
    -- User roadmaps indexes
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_user_roadmaps_user_id') THEN
        CREATE INDEX CONCURRENTLY idx_user_roadmaps_user_id ON user_roadmaps(user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_user_roadmaps_career_id') THEN
        CREATE INDEX CONCURRENTLY idx_user_roadmaps_career_id ON user_roadmaps(career_id);
    END IF;
    
    -- Step progress indexes
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_step_progress_roadmap_id') THEN
        CREATE INDEX CONCURRENTLY idx_step_progress_roadmap_id ON step_progress(roadmap_id);
    END IF;
    
    -- QnA history indexes for search
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_qna_history_user_id') THEN
        CREATE INDEX CONCURRENTLY idx_qna_history_user_id ON qna_history(user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_qna_history_question_trgm') THEN
        CREATE INDEX CONCURRENTLY idx_qna_history_question_trgm ON qna_history USING gin(question gin_trgm_ops);
    END IF;
    
    -- Resource content indexes
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_resource_content_category') THEN
        CREATE INDEX CONCURRENTLY idx_resource_content_category ON resource_content(category);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_resource_content_tags') THEN
        CREATE INDEX CONCURRENTLY idx_resource_content_tags ON resource_content USING GIN(tags);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_resource_content_title_trgm') THEN
        CREATE INDEX CONCURRENTLY idx_resource_content_title_trgm ON resource_content USING gin(title gin_trgm_ops);
    END IF;
    
END $$;

-- Create full-text search indexes
DO $$
BEGIN
    -- Add tsvector column for careers full-text search
    IF NOT EXISTS (SELECT column_name FROM information_schema.columns WHERE table_name = 'careers' AND column_name = 'search_vector') THEN
        ALTER TABLE careers ADD COLUMN search_vector tsvector;
        
        -- Update existing records
        UPDATE careers SET search_vector = to_tsvector('english', title || ' ' || description || ' ' || array_to_string(required_skills, ' '));
        
        -- Create index
        CREATE INDEX CONCURRENTLY idx_careers_search_vector ON careers USING gin(search_vector);
        
        -- Create trigger to maintain search vector
        CREATE OR REPLACE FUNCTION update_careers_search_vector() RETURNS trigger AS $$
        BEGIN
            NEW.search_vector := to_tsvector('english', NEW.title || ' ' || NEW.description || ' ' || array_to_string(NEW.required_skills, ' '));
            RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;
        
        CREATE TRIGGER careers_search_vector_update 
            BEFORE INSERT OR UPDATE ON careers
            FOR EACH ROW EXECUTE FUNCTION update_careers_search_vector();
    END IF;
    
    -- Add tsvector column for resource content full-text search
    IF NOT EXISTS (SELECT column_name FROM information_schema.columns WHERE table_name = 'resource_content' AND column_name = 'search_vector') THEN
        ALTER TABLE resource_content ADD COLUMN search_vector tsvector;
        
        -- Update existing records
        UPDATE resource_content SET search_vector = to_tsvector('english', title || ' ' || content || ' ' || array_to_string(tags, ' '));
        
        -- Create index
        CREATE INDEX CONCURRENTLY idx_resource_content_search_vector ON resource_content USING gin(search_vector);
        
        -- Create trigger to maintain search vector
        CREATE OR REPLACE FUNCTION update_resource_content_search_vector() RETURNS trigger AS $$
        BEGIN
            NEW.search_vector := to_tsvector('english', NEW.title || ' ' || NEW.content || ' ' || array_to_string(NEW.tags, ' '));
            RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;
        
        CREATE TRIGGER resource_content_search_vector_update 
            BEFORE INSERT OR UPDATE ON resource_content
            FOR EACH ROW EXECUTE FUNCTION update_resource_content_search_vector();
    END IF;
    
END $$;

-- Create analytics tables for tracking user behavior
CREATE TABLE IF NOT EXISTS user_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    event_data JSONB,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    session_id VARCHAR,
    user_agent TEXT,
    ip_address INET
);

-- Create index for analytics queries
CREATE INDEX IF NOT EXISTS idx_user_analytics_user_id ON user_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_user_analytics_event_type ON user_analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_user_analytics_timestamp ON user_analytics(timestamp DESC);

-- Create table for storing AI conversation context
CREATE TABLE IF NOT EXISTS ai_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR NOT NULL,
    conversation_id VARCHAR NOT NULL,
    message JSONB NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    context JSONB
);

-- Create index for AI conversation queries
CREATE INDEX IF NOT EXISTS idx_ai_conversations_user_id ON ai_conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_conversation_id ON ai_conversations(conversation_id);

-- Create notification system tables
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL, -- 'achievement', 'reminder', 'system', 'mentor'
    is_read BOOLEAN DEFAULT FALSE,
    data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    read_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);

-- Create user settings table
CREATE TABLE IF NOT EXISTS user_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR UNIQUE NOT NULL,
    settings JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger to update user_settings updated_at
CREATE OR REPLACE FUNCTION update_user_settings_updated_at() RETURNS trigger AS $$
BEGIN
    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER user_settings_updated_at_update 
    BEFORE UPDATE ON user_settings
    FOR EACH ROW EXECUTE FUNCTION update_user_settings_updated_at();

-- Create user feedback table
CREATE TABLE IF NOT EXISTS user_feedback (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR,
    type VARCHAR(50) NOT NULL, -- 'bug', 'feature', 'general'
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    feedback TEXT NOT NULL,
    metadata JSONB,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'reviewed', 'resolved'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_feedback_type ON user_feedback(type);
CREATE INDEX IF NOT EXISTS idx_user_feedback_status ON user_feedback(status);

COMMIT;