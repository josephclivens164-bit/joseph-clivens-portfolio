const cfg = window.PORTFOLIO_CONFIG || {};
const ready = cfg.SUPABASE_URL?.startsWith("https://") && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("VOTRE_") && window.supabase;
const $ = id => document.getElementById(id);
const notice = $("setupNotice"), loginSection = $("loginSection"), dashboard = $("dashboard"), loginMessage = $("loginMessage"), form = $("projectForm");
let client = null, rows = [];
if (ready) { client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY); notice.hidden = true; client.auth.onAuthStateChange((_e, s) => showSession(s)); client.auth.getSession().then(({ data }) => showSession(data.session)); }
function showSession(session) { const logged = !!session; loginSection.hidden = logged; dashboard.hidden = !logged; if (logged) loadAdminProjects(); }
$("loginForm").addEventListener("submit", async e => { e.preventDefault(); if (!client) return; loginMessage.textContent = "Connexion…"; const { error } = await client.auth.signInWithPassword({ email: $("email").value, password: $("password").value }); loginMessage.textContent = error ? error.message : "Connexion réussie."; });
$("logoutBtn").addEventListener("click", async () => { await client?.auth.signOut(); });
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const storagePath = url => { const m = (url || "").split("/portfolio-images/")[1]; return m ? decodeURIComponent(m.split("?")[0]) : null; };

function resetForm() { form.reset(); $("projectId").value = ""; $("published").checked = true; $("formTitle").textContent = "Ajouter une réalisation"; $("saveBtn").textContent = "Ajouter la réalisation"; $("cancelEdit").hidden = true; $("imageHint").textContent = "(PNG, JPG ou WebP, 5 Mo max)"; }
function startEdit(id) {
  const p = rows.find(r => r.id === id); if (!p) return;
  $("projectId").value = p.id; $("title").value = p.title || ""; $("category").value = p.category || "Autre"; $("description").value = p.description || "";
  $("projectUrl").value = p.project_url || ""; $("published").checked = !!p.published; $("image").value = "";
  $("formTitle").textContent = "Modifier la réalisation"; $("saveBtn").textContent = "Enregistrer les modifications"; $("cancelEdit").hidden = false;
  $("imageHint").textContent = p.image_url ? "(image actuelle conservée si vous n’en choisissez pas de nouvelle)" : "(aucune image pour le moment)";
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}
$("cancelEdit").addEventListener("click", resetForm);

form.addEventListener("submit", async e => {
  e.preventDefault(); if (!client) return;
  const btn = $("saveBtn"), label = btn.textContent, id = $("projectId").value; btn.disabled = true; btn.textContent = "Enregistrement…";
  try {
    const row = { title: $("title").value.trim(), category: $("category").value, description: $("description").value.trim(), project_url: $("projectUrl").value.trim() || null, published: $("published").checked };
    const file = $("image").files[0]; let oldImage = null;
    if (file) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Format d’image non accepté (JPG, PNG ou WebP).");
      if (file.size > 5 * 1024 * 1024) throw new Error("Image trop volumineuse (maximum 5 Mo).");
      const ext = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" })[file.type], path = `${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await client.storage.from("portfolio-images").upload(path, file, { upsert: false, contentType: file.type }); if (upErr) throw upErr;
      row.image_url = client.storage.from("portfolio-images").getPublicUrl(path).data.publicUrl;
      oldImage = id ? rows.find(r => r.id === id)?.image_url : null;
    }
    const { error } = id ? await client.from("projects").update(row).eq("id", id) : await client.from("projects").insert(row);
    if (error) throw error;
    const old = storagePath(oldImage); if (old) await client.storage.from("portfolio-images").remove([old]);
    resetForm(); await loadAdminProjects();
  } catch (err) { alert("Erreur : " + err.message); } finally { btn.disabled = false; btn.textContent = id && !$("projectId").value ? "Ajouter la réalisation" : label; }
});

async function loadAdminProjects() {
  const box = $("projectList"); const { data, error } = await client.from("projects").select("*").order("created_at", { ascending: false });
  if (error) { box.textContent = error.message; return; } rows = data || [];
  box.innerHTML = "<h3>Travaux enregistrés</h3>" + (rows.length ? rows.map(p => `<div class="admin-item"><span><b>${esc(p.title)}</b><br>${esc(p.category)} · ${p.published ? "Publié" : "Brouillon"}</span><span class="admin-actions"><button data-edit="${p.id}">Modifier</button><button data-del="${p.id}">Supprimer</button></span></div>`).join("") : "<p>Aucune réalisation enregistrée dans Supabase. Les réalisations statiques du site restent affichées.</p>");
  box.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => startEdit(b.dataset.edit)));
  box.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => deleteProject(b.dataset.del)));
}
async function deleteProject(id) {
  if (!confirm("Supprimer cette réalisation ?")) return;
  const img = storagePath(rows.find(r => r.id === id)?.image_url);
  const { error } = await client.from("projects").delete().eq("id", id);
  if (error) return alert(error.message);
  if (img) await client.storage.from("portfolio-images").remove([img]);
  if ($("projectId").value === id) resetForm(); loadAdminProjects();
}
