// Backend: única camada que conhece a chave do TMDb e fala com a API externa.
// O frontend (pasta /public) nunca acessa o TMDb diretamente.
const TMDB_BASE = "https://api.themoviedb.org/3";

module.exports = async function handler(req, res) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: "TMDB_API_KEY não configurada no servidor." });
    return;
  }

  const { action, q, id } = req.query;

  try {
    let url;
    if (action === "search") {
      if (!q) {
        res.status(400).json({ error: "Parâmetro 'q' é obrigatório." });
        return;
      }
      url = `${TMDB_BASE}/search/movie?api_key=${apiKey}&language=pt-BR&query=${encodeURIComponent(q)}`;
    } else if (action === "details") {
      if (!id) {
        res.status(400).json({ error: "Parâmetro 'id' é obrigatório." });
        return;
      }
      url = `${TMDB_BASE}/movie/${encodeURIComponent(id)}?api_key=${apiKey}&language=pt-BR`;
    } else if (action === "popular") {
      url = `${TMDB_BASE}/movie/popular?api_key=${apiKey}&language=pt-BR&page=1`;
    } else {
      res.status(400).json({ error: "Ação inválida. Use action=search|details|popular." });
      return;
    }

    const tmdbRes = await fetch(url);
    const data = await tmdbRes.json();
    res.status(tmdbRes.status).json(data);
  } catch (err) {
    res.status(502).json({ error: "Falha ao consultar o TMDb.", details: String(err) });
  }
};
