-- Add the three CLOUDS IN HEAVEN fragrance identifiers without deleting existing research.
alter table public.fragrance_evaluations drop constraint if exists fragrance_evaluations_fragrance_slug_check;
alter table public.fragrance_evaluations add constraint fragrance_evaluations_fragrance_slug_check
  check (fragrance_slug in ('veil-of-winter-blossom','quiet-masculinity','osmanthus-skin','chiaroscuro','peach','floral'));
alter table public.research_registrations drop constraint if exists research_interests_valid;
alter table public.research_registrations add constraint research_interests_valid
  check (fragrance_interests <@ array['veil-of-winter-blossom','quiet-masculinity','osmanthus-skin','chiaroscuro','peach','floral']::text[]);
alter table public.research_events drop constraint if exists research_events_fragrance_slug_check;
alter table public.research_events add constraint research_events_fragrance_slug_check
  check (fragrance_slug is null or fragrance_slug in ('veil-of-winter-blossom','quiet-masculinity','osmanthus-skin','chiaroscuro','peach','floral'));
