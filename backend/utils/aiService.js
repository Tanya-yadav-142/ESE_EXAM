const axios = require("axios");

const analyzeComplaint = async (complaint, existingComplaint) => {
  try {
    // 🔒 limit text to avoid token error
    const shortDesc = complaint.description ? complaint.description.slice(0, 300) : "";

    const prompt = `
You are an AI assistant for a smart complaint management system.

Your job is to generate a response based on whether the complaint already exists in the system.

Complaint Details:
Title: ${complaint.title}
Description: ${shortDesc}
Category: ${complaint.category}

Condition:
If the complaint is already registered (existingComplaint = ${existingComplaint ? "true" : "false"}):

- Inform the user that the issue has already been reported
- Mention that the work is currently in progress
- Politely ask for patience

If the complaint is NOT registered (existingComplaint = false):

- Thank the user for reporting the issue
- Ask them to register the complaint officially
- Encourage them that action will be taken after submission

IMPORTANT:
- Return ONLY valid JSON
- Do NOT include extra text
- Do NOT include numbering

Return format:

{
  "status": "In Progress" or "New",
  "response": "your message here"
}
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
