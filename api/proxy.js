export default async function handler(req, res) {
  const { ip, path } = req.query;

  if (!ip || !path) {
    return res.status(400).json({ error: "Missing ip or path" });
  }

  try {
    const response = await fetch(`http://${ip}/${path}`);
    const text = await response.text();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "application/json");

    res.status(200).send(text);
  } catch (err) {
    res.status(500).json({ error: "Failed to reach device" });
  }
}
