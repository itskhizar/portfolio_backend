-- Migration: align database with full project pipeline support
-- Run once against your portfolio CRM database

-- Add missing project lifecycle statuses used by admin kanban
ALTER TYPE project_status ADD VALUE IF NOT EXISTS 'testing';
ALTER TYPE project_status ADD VALUE IF NOT EXISTS 'delivery';

-- Allow manual admin project creation without a linked request
ALTER TABLE client_projects ALTER COLUMN request_id DROP NOT NULL;

-- Optional admin notes on active projects
ALTER TABLE client_projects ADD COLUMN IF NOT EXISTS admin_notes TEXT;
