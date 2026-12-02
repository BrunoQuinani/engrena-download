// A chave "publishable" é pública por desenho; os dados são protegidos pelo RLS do banco.
const sb = supabase.createClient(
  "https://fdhkcbsazgidnmkxspwg.supabase.co",
  "sb_publishable_maNCoIioNUi-8_Aogfqzew_Tm_PeF7P"
);
const msg = (t, cls) => { const m = document.getElementById("msg"); m.textContent = t; m.className = cls || ""; };
const form = document.getElementById("form");

// O link do e-mail traz a sessão de recuperação na URL; o supabase-js a lê sozinho.
sb.auth.onAuthStateChange((evento) => {
  if (evento === "PASSWORD_RECOVERY" || evento === "SIGNED_IN") form.hidden = false;
});
setTimeout(async () => {
  const { data } = await sb.auth.getSession();
  if (data.session) form.hidden = false;
  else if (form.hidden) msg("Link inválido ou expirado. Peça um novo em “Esqueci minha senha” no aplicativo.", "erro");
}, 1500);

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const s1 = document.getElementById("s1").value, s2 = document.getElementById("s2").value;
  if (s1 !== s2) return msg("As senhas não conferem.", "erro");
  document.getElementById("salvar").disabled = true;
  const { error } = await sb.auth.updateUser({ password: s1 });
  if (error) { document.getElementById("salvar").disabled = false; return msg("Não foi possível salvar: " + error.message, "erro"); }
  form.hidden = true;
  await sb.auth.signOut();
  msg("Senha alterada! Já pode voltar ao aplicativo e entrar com a nova senha.", "ok");
});
