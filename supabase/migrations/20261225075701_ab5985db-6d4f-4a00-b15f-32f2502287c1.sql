-- 1. Public readers only see published posts whose publication time has arrived
DROP POLICY IF EXISTS "Anyone can view published blog posts" ON public.blog_posts;

CREATE POLICY "Anyone can view published blog posts"
ON public.blog_posts
FOR SELECT
TO public
USING (status = 'published' AND published_at IS NOT NULL AND published_at <= now());

-- 2. Publication date integrity: no backdating, and locked once the post has gone live
CREATE OR REPLACE FUNCTION public.protect_blog_post_published_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'UPDATE'
     AND OLD.published_at IS NOT NULL
     AND OLD.published_at <= now() THEN
    -- The post has already had a live publication date: keep it
    NEW.published_at := OLD.published_at;
    RETURN NEW;
  END IF;

  IF NEW.published_at IS NOT NULL AND NEW.published_at < now() THEN
    -- Backdating is not allowed
    NEW.published_at := now();
  END IF;

  IF NEW.status = 'published' AND NEW.published_at IS NULL THEN
    NEW.published_at := now();
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_blog_posts_published_at ON public.blog_posts;

CREATE TRIGGER protect_blog_posts_published_at
BEFORE INSERT OR UPDATE ON public.blog_posts
FOR EACH ROW
EXECUTE FUNCTION public.protect_blog_post_published_at();