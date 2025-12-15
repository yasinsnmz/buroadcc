/*
  # Add Logo and WhatsApp Settings

  ## Overview
  This migration adds logo URL and WhatsApp button settings to the site_content table
  so they can be managed from the admin panel.

  ## Changes
  
  1. Updates
     - Add 'logo' section to site_content for storing logo URL
     - Add 'whatsapp' section to site_content for storing WhatsApp button settings

  ## Security
  
  - Existing RLS policies apply to new sections
  - Public users can read settings
  - Authenticated admins can update settings

  ## Notes
  
  - Logo URL supports JPEG and PNG formats
  - WhatsApp settings include button text, phone number, and colors
*/

-- Insert logo settings
INSERT INTO site_content (section, content)
VALUES (
  'logo',
  '{"logoUrl": "/download.jpg"}'::jsonb
)
ON CONFLICT (section) DO NOTHING;

-- Insert WhatsApp button settings
INSERT INTO site_content (section, content)
VALUES (
  'whatsapp',
  '{
    "phoneNumber": "+905335821111",
    "buttonText": "WhatsApp ile İletişim",
    "bgColor": "#C2A67E",
    "textColor": "#0B1C36",
    "hoverBgColor": "#0B1C36",
    "hoverTextColor": "#C2A67E"
  }'::jsonb
)
ON CONFLICT (section) DO NOTHING;
