// cohereClient.js
require('dotenv').config();
const { CohereClient } = require("cohere-ai");

// Crée un client Cohere avec ta clé
const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

async function extractWithCohere(message) {
  const prompt = `Extract the task, date and person from the following message: "${message}". Respond with a JSON object like:
{
  "task": "...",
  "date": "...",
  "person": "..."
}`;

  try {
    const response = await cohere.chat({
      model: "command-r", //  compatible avec chat()
      message: prompt,
      temperature: 0.3,
    });

    let text = response.text.trim();

    // Supprime les balises markdown ```json ... ```
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    try {
      return JSON.parse(text);
    } catch (err) {
      console.error('Impossible de parser la réponse :', text);
      return { task: '', date: '', person: '' };
    }
    
  } catch (err) {
    console.error("Erreur d'extraction :", err.message);
    return { task: '', date: '', person: '' };
  }
}


module.exports = extractWithCohere;
