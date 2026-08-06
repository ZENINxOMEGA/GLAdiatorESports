-- GLAdiator Esports: Row Level Security (RLS) Enforcements
-- Applies Zero-Trust policies to prevent unauthorized database access via the public anon key.

-- ==========================================
-- 1. ENABLE ROW LEVEL SECURITY
-- ==========================================
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE club_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- 2. PUBLIC READ, ADMIN WRITE (Public Content)
-- ==========================================
-- Tables that power the public-facing website should be readable by anyone, 
-- but only editable by authenticated admins.

-- Teams
CREATE POLICY "Public read access for teams" ON teams FOR SELECT USING (true);
CREATE POLICY "Admin write access for teams" ON teams FOR ALL USING (auth.uid() IS NOT NULL);

-- Members
CREATE POLICY "Public read access for members" ON members FOR SELECT USING (true);
CREATE POLICY "Admin write access for members" ON members FOR ALL USING (auth.uid() IS NOT NULL);

-- Events
CREATE POLICY "Public read access for events" ON events FOR SELECT USING (true);
CREATE POLICY "Admin write access for events" ON events FOR ALL USING (auth.uid() IS NOT NULL);

-- Matches
CREATE POLICY "Public read access for matches" ON matches FOR SELECT USING (true);
CREATE POLICY "Admin write access for matches" ON matches FOR ALL USING (auth.uid() IS NOT NULL);

-- News
CREATE POLICY "Public read access for news" ON news FOR SELECT USING (true);
CREATE POLICY "Admin write access for news" ON news FOR ALL USING (auth.uid() IS NOT NULL);

-- Gallery
CREATE POLICY "Public read access for gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Admin write access for gallery" ON gallery FOR ALL USING (auth.uid() IS NOT NULL);

-- Sponsors
CREATE POLICY "Public read access for sponsors" ON sponsors FOR SELECT USING (true);
CREATE POLICY "Admin write access for sponsors" ON sponsors FOR ALL USING (auth.uid() IS NOT NULL);

-- Club Info
CREATE POLICY "Public read access for club_info" ON club_info FOR SELECT USING (true);
CREATE POLICY "Admin write access for club_info" ON club_info FOR ALL USING (auth.uid() IS NOT NULL);


-- ==========================================
-- 3. PUBLIC WRITE, ADMIN READ (Contact Form)
-- ==========================================
-- The contact form needs to accept messages from anyone (anon), 
-- but only admins should be able to view or delete them.

CREATE POLICY "Public insert access for contact" ON contact FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin full access for contact" ON contact FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete access for contact" ON contact FOR DELETE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update access for contact" ON contact FOR UPDATE USING (auth.uid() IS NOT NULL);


-- ==========================================
-- 4. STRICT ADMIN-ONLY (Admin Table)
-- ==========================================
-- The admins table validates logins. It must be readable by authenticated users 
-- so the login check works, but absolutely NO ONE should be able to insert/update 
-- via the API. New admins must be added via the Supabase Dashboard.

CREATE POLICY "Admin select access for admins" ON admins FOR SELECT USING (auth.uid() IS NOT NULL);
-- No insert/update/delete policies means it defaults to DENY for all API requests.
