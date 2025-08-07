const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey:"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",
  dangerouslyAllowBrowser: true
});

async function sendMsgToOpenAI(message) {
  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    prompt: message,
    temperature: 0.7,
    max_tokens: 150,
    frequency_penalty: 0.0,
    presence_penalty: 0.0,
  });

  return res.choices[0].text;
}

module.exports = { sendMsgToOpenAI };