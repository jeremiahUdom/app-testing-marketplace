-- Migration: create_campaign_status_enums
-- Description:
-- Creates enum types for campaign and participation statuses.

CREATE TYPE public.campaign_status AS ENUM (
  'open',
  'closed'
);

CREATE TYPE public.participation_status AS ENUM (
  'joined',
  'completed',
  'left'
);