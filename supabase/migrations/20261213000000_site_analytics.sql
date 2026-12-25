-- Lightweight, privacy-conscious daily page-view analytics for the admin dashboard.
create table if not exists public.site_daily_analytics (
  day date not null default current_date,
  path text not null,
  views bigint not null default 0 check (views >= 0),
  updated_at timestamptz not null default now(),
  primary key (day, path),
  constraint site_daily_analytics_path_length check (char_length(path) between 1 and 200)
);

alter table public.site_daily_analytics enable row level security;

create or replace function public.record_site_view(view_path text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if view_path is null or view_path !~ '^/' or char_length(view_path) > 200 then
    return;
  end if;

  insert into public.site_daily_analytics (day, path, views, updated_at)
  values (current_date, view_path, 1, now())
  on conflict (day, path) do update
    set views = site_daily_analytics.views + 1,
        updated_at = now();
end;
$$;

revoke all on function public.record_site_view(text) from public;
grant execute on function public.record_site_view(text) to anon, authenticated;

create index if not exists site_daily_analytics_day_idx
  on public.site_daily_analytics (day desc, views desc);
