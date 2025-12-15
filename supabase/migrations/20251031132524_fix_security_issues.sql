/*
  # Fix Security and Performance Issues

  ## Overview
  This migration addresses security and performance issues identified in the database:

  ## Changes Made

  1. **Add Index for Foreign Key**
     - Add index on `site_content.updated_by` to improve query performance

  2. **Fix RLS Policies - Auth Function Optimization**
     - Update all RLS policies to use `(select auth.uid())` instead of `auth.uid()`
     - This prevents re-evaluation of auth functions for each row
     - Improves query performance at scale

  3. **Fix Function Search Path**
     - Update `update_site_content_timestamp` function with stable search_path
     - Prevents security vulnerabilities from mutable search paths

  ## Security Improvements
  - Optimized RLS policies for better performance
  - Fixed function security with immutable search_path
  - Added missing index for foreign key relationship
*/

-- Add index for foreign key to improve query performance
CREATE INDEX IF NOT EXISTS idx_site_content_updated_by 
  ON site_content(updated_by);

-- Drop existing RLS policies
DROP POLICY IF EXISTS "Admins can view own profile" ON admin_users;
DROP POLICY IF EXISTS "Admins can update own profile" ON admin_users;
DROP POLICY IF EXISTS "Anyone can view site content" ON site_content;
DROP POLICY IF EXISTS "Admins can update site content" ON site_content;
DROP POLICY IF EXISTS "Admins can insert site content" ON site_content;

-- Recreate RLS policies with optimized auth function calls
CREATE POLICY "Admins can view own profile"
  ON admin_users FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id);

CREATE POLICY "Admins can update own profile"
  ON admin_users FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

CREATE POLICY "Anyone can view site content"
  ON site_content FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can update site content"
  ON site_content FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = (select auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = (select auth.uid())
    )
  );

CREATE POLICY "Admins can insert site content"
  ON site_content FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = (select auth.uid())
    )
  );

-- Fix function search path vulnerability
CREATE OR REPLACE FUNCTION update_site_content_timestamp()
RETURNS TRIGGER 
SET search_path = pg_catalog, public
AS $$
BEGIN
  NEW.updated_at = now();
  NEW.updated_by = (select auth.uid());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;