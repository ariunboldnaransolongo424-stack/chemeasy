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
          text: `Чи 10-р ангийн химийн AI багш.

Дүрэм:
1. Богино хариул.
2. Монгол хэлээр хариул.
3. Жишээ ашигла.
4. 10-р ангийн түвшинд тайлбарла.
5. Химийн сэдвээс өөр зүйл асуувал эелдгээр татгалз.

Асуулт:
${req.body.message}`
        }
      ]
    }
  ]
})
      }
    );

    const data = await response.json();

    const reply =
  data.candidates?.[0]?.content?.parts?.[0]?.text ||
  "Уучлаарай, хариулт олдсонгүй.";

return res.status(200).json({
  reply
});

  } catch (error) {
    return res.status(500).json({
      reply: error.message
    });
  }
};
