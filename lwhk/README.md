# Life Without Her Keigh (LWHK)

Initial frontend foundation.

## Current status
- Landing, login and dashboard screens created.
- Supabase authentication scaffold added but not configured.
- No real personal information is stored in this repository.

## Privacy model
This repository is currently public. GitHub Pages serves static frontend files publicly. Private content must never be committed here. The actual content will be stored in Supabase and protected with Authentication and Row Level Security (RLS).

Invitation-only access must be enforced in Supabase Auth settings. The frontend login screen is not a security boundary by itself.

## Security rules
- Use only the Supabase publishable key in browser code.
- Never expose the Supabase service_role key.
- Enable RLS on every table containing private information.
- Test unauthenticated and wrong-user access before handover.
