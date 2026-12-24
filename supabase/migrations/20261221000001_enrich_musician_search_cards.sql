-- Enrich the public card with city, instrument, genre, and availability.
-- Keep SECURITY DEFINER (do not set security_invoker). See ADR 0002.
-- New file only. Do not edit 20260930000001_musician_search_cards.sql.

create or replace view public.musician_search_cards as
select
  m.id,
  m.display_name,
  m.zip_code,
  m.avatar_url,
  m.primary_instrument_id,
  m.primary_genre_id,
  extract(year from age(m.date_of_birth))::int as age,
  z.city,
  i.name as instrument,
  g.name as genre,
  (
    select ma.availability::text
    from public.musician_availability ma
    where ma.musician_id = m.id
      and ma.availability <> 'not_available'
    order by ma.availability
    limit 1
  ) as availability
from public.musicians m
left join public.zip_codes z on z.zip = m.zip_code
left join public.instruments i on i.id = m.primary_instrument_id
left join public.genres g on g.id = m.primary_genre_id;

grant select on public.musician_search_cards to anon, authenticated;

comment on view public.musician_search_cards is
  'SECURITY DEFINER on purpose: computes age from date_of_birth while client roles have no access to public.musicians. Joins city, instrument, genre, and one availability value. Bypasses RLS on underlying tables, so any row filtering must go in this view''s WHERE clause. Do not set security_invoker = true.';