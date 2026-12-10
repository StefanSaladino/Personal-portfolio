export const TRACES = [
  { id:"shared", label:"Shared place", summary:"Both members can work with a saved place in their shared workspace.", stages:[
    { name:"Identity", detail:"An authenticated member opens a saved place.", source:"Supabase Auth / auth.uid()" },
    { name:"Membership", detail:"The policy checks whether the user belongs to the place’s couple.", source:"is_couple_member(couple_id)" },
    { name:"Storage", detail:"The places policies permit member reads and updates within that couple.", source:"places_select_members / places_update_members" },
    { name:"Response", detail:"The authorized record is returned to the requesting client.", source:"PostgreSQL row-level security" }
  ], result:"Shared record", outcome:"Accessible to members of the same couple; not to an unrelated user." },
  { id:"note", label:"Recipient-only note", summary:"A note belongs to a shared workspace, but delivery state belongs to its recipient.", stages:[
    { name:"Identity", detail:"The intended recipient opens the app and requests a pending note.", source:"Supabase Auth / auth.uid()" },
    { name:"Membership", detail:"The claim function checks membership and the matching recipient.", source:"claim_next_login_note()" },
    { name:"Storage", detail:"The function locks the next eligible row and records that it has been seen.", source:"FOR UPDATE SKIP LOCKED / seen_at" },
    { name:"Response", detail:"The recipient receives the claimed note. The notes table is also enrolled in Realtime for live delivery.", source:"supabase_realtime / notes" }
  ], result:"Recipient-scoped state", outcome:"Only the recipient can use the documented seen and dismissal functions for that note." },
  { id:"prediction", label:"Hidden prediction", summary:"Workspace membership alone does not grant access to a hidden answer.", stages:[
    { name:"Identity", detail:"The answering partner requests the current prediction state before reveal.", source:"Supabase Auth / auth.uid()" },
    { name:"Membership", detail:"The read function verifies membership before selecting the permitted prediction state.", source:"get_hidden_bet_states(p_couple_id)" },
    { name:"Storage", detail:"The hidden-answer table has RLS enabled and direct browser grants revoked.", source:"bet_hidden_answers" },
    { name:"Response", detail:"The function returns a null prediction to the answering partner until the authorized reveal.", source:"Conditional secret_answer projection" }
  ], result:"Filtered response", outcome:"The private value is withheld by the server, not merely hidden by interface styling." }
] as const;
