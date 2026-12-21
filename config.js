/* Life Questlog online accounts (Supabase).
   With both values filled in, people sign in and their progress is saved to their account.
   Leave both empty to use the app without accounts (progress then stays on the device).
   The publishable key is meant to be public: the database rules only let each person read and
   write their own progress. Never put a secret key (sb_secret_...) or the database password here. */
window.QL_CLOUD = window.QL_CLOUD || {
  url: 'https://ukwxqihiqmypoqsurgzc.supabase.co',
  key: 'sb_publishable_rZAimX7ogsCaxyNqdbRHjQ_M_omhkwO'
};
