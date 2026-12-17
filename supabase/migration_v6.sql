-- ============================================================
-- TALIMI — migration v6: lock down functions (already applied to the live project)
-- ============================================================
-- Trigger functions run automatically; nobody should call them over the API.
revoke execute on function public.auto_confirm_user() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
-- Only signed-in students may record lesson progress.
revoke execute on function public.complete_lesson(text, int, int) from public, anon;
grant execute on function public.complete_lesson(text, int, int) to authenticated;
