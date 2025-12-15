/*
  # Add INSERT Policy for Admin Users

  ## Overview
  This migration adds an INSERT policy for the admin_users table to allow
  new admin users to register themselves.

  ## Changes Made

  1. **Add INSERT Policy**
     - Allow authenticated users to insert their own profile
     - Ensures users can only create records with their own auth.uid()
     - Maintains security by preventing users from creating profiles for others

  ## Security
  - Users can only insert records where the id matches their auth.uid()
  - This prevents privilege escalation or creating admin accounts for others
*/

-- Add INSERT policy for admin_users table
CREATE POLICY "Admins can insert own profile"
  ON admin_users FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = id);
