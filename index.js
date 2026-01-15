import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Servir tous les fichiers statiques
app.use(express.static(path.join(__dirname, "public")));

// Fichier menu HTML intégré
const menuHTML = `
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>🌟 BoninTools - Menu Principal</title>
<style>
  body { font-family: Arial, sans-serif; background:#121212; color:#f0f0f0; text-align:center; margin:0; padding:0; }
  header { display:flex; justify-content:flex-end; padding:10px 20px; background:#1f1f1f; }
  button { background:#00ff00; color:#000; border:none; padding:8px 12px; font-weight:bold; cursor:pointer; border-radius:5px; }
  h1 { margin:30px 0; }
  ul { list-style:none; padding:0; }
  li { margin: 15px 0; }
  a { color:#00ff00; text-decoration:none; font-size:20px; }
  a:hover { text-decoration:underline; }
</style>
</head>
<body>
<header>
  <button id="addShortcutBtn">➕ Ajouter BoninTools</button>
</header>

<h1>🌟 BoninTools - Menu Principal</h1>
<ul>
  <li><a href="/BoninCalc">BoninCalc</a></li>
  <li><a href="/BoninIDE">BoninIDE</a></li>
  <li><a href="/BoninPass">BoninPass</a></li>
  <li><a href="/BoninTime">BoninTime</a></li>
  <li><a href="/BoninFile">BoninFile</a></li>
  <li><a href="/BoninPassCheck">BoninPassCheck</a></li>
  <li><a href="/BoninNote">BoninNote</a></li>
  <li><a href="/BoninActu">BoninActu</a></li>
</ul>

<script>
// ===================== PWA pour mobile =====================
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

document.getElementById('addShortcutBtn').addEventListener('click', async () => {
  // Mobile PWA
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const choiceResult = await deferredPrompt.userChoice;
    deferredPrompt = null;
    return;
  }

  // PC / Télécharger raccourci .url
  const link = 'data:text/plain, [InternetShortcut]\\nURL=' + window.location.href + '\\n';
  const blob = new Blob([link], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'BoninTools.url';
  a.click();
  URL.revokeObjectURL(url);
});
</script>
</body>
</html>
`;

// Route racine : menu principal
app.get("/", (req, res) => {
  res.send(menuHTML);
});

// Redirection vers outils
app.get("/:tool", (req, res) => {
  const tool = req.params.tool;
  res.sendFile(path.join(__dirname, "public", tool, "index.html"), (err) => {
    if (err) res.status(404).send("<h1>404 - Outil introuvable</h1>");
  });
});

// Lancer serveur
app.listen(PORT, () => {
  console.log(`✅ BoninTools server lancé sur http://localhost:${PORT}`);
});
