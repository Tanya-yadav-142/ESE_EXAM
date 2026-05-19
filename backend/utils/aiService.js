const axios = require("axios");

const analyzeComplaint = async (complaint) => {
  try {
    // 🔒 limit text to avoid token error
    const shortDesc = complaint.description.slice(0, 300);

    const prompt = `
You are an AI complaint assistant.

Complaint:
Title: ${complaint.title}
Description: ${shortDesc}
Category: ${complaint.category}

Tasks:
1. Priority (Low/Medium/High)
2. Department
3. Short summary
4. Response message

Keep answer short.
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200, // ✅ FIX TOKEN ERROR
        temperature: 0.6,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.log(error.response?.data || error.message);
    return "AI service unavailable";
  }
};

module.exports = analyzeComplaint;
