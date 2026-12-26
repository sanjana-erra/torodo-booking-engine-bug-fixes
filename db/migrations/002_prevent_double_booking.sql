-- Prevent more than one active hold or confirmed booking per slot.
CREATE UNIQUE INDEX holds_one_live_per_slot
ON holds (slot_id)
WHERE status IN ('active', 'confirmed');
