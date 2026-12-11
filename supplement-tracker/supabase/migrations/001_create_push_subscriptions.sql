BEGIN;

CREATE TABLE public.push_subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL DEFAULT auth.uid()
        REFERENCES auth.users(id) ON DELETE CASCADE,
    endpoint TEXT NOT NULL UNIQUE,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    device_name TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);


CREATE INDEX idx_push_subscriptions_user_id
    ON public.push_subscriptions(user_id);


ALTER TABLE public.push_subscriptions
    ENABLE ROW LEVEL SECURITY;


REVOKE ALL ON public.push_subscriptions FROM anon;

GRANT SELECT, INSERT, UPDATE, DELETE
    ON public.push_subscriptions TO authenticated;


CREATE POLICY "Users manage their own subscriptions"
ON public.push_subscriptions
FOR ALL
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

COMMIT;