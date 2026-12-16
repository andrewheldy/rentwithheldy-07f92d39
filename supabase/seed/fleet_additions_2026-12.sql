-- Fleet additions of 2026-12-16: two company-owned vehicles (no consignment)
-- that started taking Turo trips after the fleet roster seed. Added so the
-- Turo trip earnings export of 2026-12-16 can be imported.
--
-- Same conventions as fleet_roster.sql: deterministic id from the VIN, hidden
-- from the public site until photos and descriptions are added in /admin.
-- Color confirmed by the owner. Daily rate, plate and Wheelbase ID come from
-- the Wheelbase fleet report (published listing). Mileage is the latest Turo
-- check-out odometer; in_service_on is the first Turo trip.
--
-- Idempotent: re-running is a no-op.
BEGIN;

CREATE TEMP TABLE fleet_seed (
  seed_key text, make text, model text, year int, color text, daily_rate numeric,
  vin text, license_plate text, current_mileage int, fleet_status text,
  in_service_on date, out_of_service_on date, turo_id text, wheelbase_id text
) ON COMMIT DROP;

INSERT INTO fleet_seed VALUES
  ('3VV5X7B29RM055292', 'Volkswagen', 'Taos', 2024, 'Black', 50.00, '3VV5X7B29RM055292', 'SXQP05', 16864, 'active', '2026-11-27'::date, NULL::date, '3993561', '579400'),
  ('1GNSCBKD1PR226525', 'Chevrolet', 'Suburban', 2023, 'Black', 100.00, '1GNSCBKD1PR226525', 'EDT1633', 62992, 'active', '2026-12-12'::date, NULL::date, '4009386', '582511');

INSERT INTO public.vehicles (
  id, make, model, year, color, daily_rate, vin, license_plate, current_mileage,
  fleet_status, show_on_site, in_service_on, out_of_service_on
)
SELECT md5('rwh-fleet:' || seed_key)::uuid, make, model, year, color, daily_rate, vin,
  license_plate, current_mileage, fleet_status, false, in_service_on, out_of_service_on
FROM fleet_seed
ON CONFLICT DO NOTHING;

INSERT INTO public.vehicle_external_refs (vehicle_id, source, external_id)
SELECT v.id, r.source, r.external_id
FROM fleet_seed s
JOIN public.vehicles v ON v.id = md5('rwh-fleet:' || s.seed_key)::uuid
CROSS JOIN LATERAL (VALUES ('turo', s.turo_id), ('wheelbase', s.wheelbase_id)) AS r(source, external_id)
WHERE r.external_id IS NOT NULL
ON CONFLICT DO NOTHING;

COMMIT;
