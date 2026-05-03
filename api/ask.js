export default async function handler(req, res) {
  const { q } = req.query;

  try {
    const response = await fetch("https://api.nvidia.com/...", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.NVIDIA_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ input: q })
    });

    const data = await response.json();
    res.status(200).json(data);

  } catch (err) {
    res.status(500).json({ error: "bruh it broke" });
  }
}