-- Authors can see their own pending forum posts while they await moderation.
drop policy if exists forum_topics_public_read on public.forum_topics;
create policy forum_topics_public_read on public.forum_topics
for select using (status = 'published' or author_id = auth.uid());

drop policy if exists forum_replies_public_read on public.forum_replies;
create policy forum_replies_public_read on public.forum_replies
for select using (status = 'published' or author_id = auth.uid());
