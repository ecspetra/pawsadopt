-- Store emails trimmed and lowercased. Together with the existing unique index on
-- "email", the CHECK constraint makes email uniqueness case-insensitive.

-- Refuse to run, rather than silently merging accounts, if existing rows collide.
DO $$
DECLARE
    conflicts text;
BEGIN
    SELECT string_agg(format('%s (%s accounts)', normalized, accounts), ', ' ORDER BY normalized)
    INTO conflicts
    FROM (
        SELECT lower(btrim("email")) AS normalized, count(*) AS accounts
        FROM "User"
        GROUP BY 1
        HAVING count(*) > 1
    ) AS duplicates;

    IF conflicts IS NOT NULL THEN
        RAISE EXCEPTION 'Cannot normalize user emails. These addresses belong to more than one account when compared case-insensitively: %', conflicts
            USING HINT = 'Merge or rename the conflicting accounts, run "prisma migrate resolve --rolled-back 20261127200400_normalize_user_emails", then deploy again.';
    END IF;
END $$;

UPDATE "User" SET "email" = lower(btrim("email")) WHERE "email" <> lower(btrim("email"));

ALTER TABLE "User" ADD CONSTRAINT "User_email_normalized_check" CHECK ("email" = lower(btrim("email")));
