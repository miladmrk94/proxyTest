export default async function handler(req, res) {
  try {
    const response = await fetch("https://www.youtube.com", {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const text = await response.text();

    res.status(200).send(text);
  } catch (e) {
    res.status(500).send("ERROR: " + e.message);
  }
}
