-- Migration: Add qualifications table
-- Run this in the portfolio database

DO $$ BEGIN
  CREATE TYPE qualification_type AS ENUM (
    'degree',
    'certification',
    'course',
    'achievement'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;


CREATE TABLE IF NOT EXISTS qualifications (
    id              UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    title           VARCHAR(255)    NOT NULL,
    institution     VARCHAR(255),
    type            qualification_type  NOT NULL DEFAULT 'degree',
    year            VARCHAR(10),
    description     TEXT,
    icon            VARCHAR(255),
    display_order   INT             NOT NULL DEFAULT 0,
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Insert default qualifications data
INSERT INTO qualifications (title, institution, type, year, description, display_order) VALUES
  ('Bachelor of Science in Computer Science', 'COMSATS University', 'degree', '2024', 'Specialization in Software Engineering and Web Technologies', 1),
  ('Full-Stack Web Development', 'Various Platforms', 'certification', '2023', 'React, NestJS, PostgreSQL, Docker, AWS', 2),
  ('AWS Cloud Practitioner', 'Amazon Web Services', 'certification', '2023', 'Cloud computing fundamentals and AWS services', 3)
ON CONFLICT DO NOTHING;
