module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: req.body.message
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();

    return res.status(200).json({
      reply: JSON.stringify(data)
    });

  } catch (error) {
    return res.status(500).json({
      reply: error.message
    });
  }
};
