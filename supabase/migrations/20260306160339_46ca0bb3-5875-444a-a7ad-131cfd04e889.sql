-- Comments table
CREATE TABLE public.comments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id TEXT NOT NULL,
  name TEXT NOT NULL,
  comment_text TEXT NOT NULL,
  likes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read comments" ON public.comments FOR SELECT USING (true);
CREATE POLICY "Anyone can insert comments" ON public.comments FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update comment likes" ON public.comments FOR UPDATE USING (true) WITH CHECK (true);

-- Post views table
CREATE TABLE public.post_views (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id TEXT NOT NULL UNIQUE,
  views INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE public.post_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read views" ON public.post_views FOR SELECT USING (true);
CREATE POLICY "Anyone can insert views" ON public.post_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update views" ON public.post_views FOR UPDATE USING (true) WITH CHECK (true);

-- Function to increment views
CREATE OR REPLACE FUNCTION public.increment_views(p_post_id TEXT)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_views INTEGER;
BEGIN
  INSERT INTO post_views (post_id, views)
  VALUES (p_post_id, 1)
  ON CONFLICT (post_id)
  DO UPDATE SET views = post_views.views + 1
  RETURNING views INTO current_views;
  RETURN current_views;
END;
$$;