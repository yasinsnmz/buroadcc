/*
  # Create Contact Settings

  1. Purpose
    - Stores contact page configuration
    - Allows admin to customize all contact information

  2. Content Structure
    - Page titles and descriptions
    - Contact information (phone, email, address)
    - WhatsApp details
    - Working hours
    - Map embed URL
*/

INSERT INTO site_content (section, content)
VALUES (
  'contact',
  jsonb_build_object(
    'title', 'İletişim',
    'subtitle', 'Hukuki Danışmanlık İçin Bize Ulaşın',
    'description', 'Sorularınız için bize ulaşın, size en kısa sürede dönüş yapalım.',
    'phone', '+90 (500) 123 45 67',
    'email', 'info@avukat.com',
    'address', 'Örnek Mahallesi, Hukuk Sokak No:123, İstanbul',
    'whatsappNumber', '+905001234567',
    'whatsappDisplay', '+90 (500) 123 45 67',
    'workingHours', 'Pazartesi - Cuma: 09:00 - 18:00<br />Cumartesi: 10:00 - 14:00',
    'mapEmbedUrl', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.6891636613877!2d29.008696!3d41.080566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDA0JzUwLjAiTiAyOcKwMDAnMzEuMyJF!5e0!3m2!1sen!2str!4v1234567890',
    'formTitle', 'Mesaj Gönderin'
  )
)
ON CONFLICT (section) 
DO UPDATE SET 
  content = EXCLUDED.content;
