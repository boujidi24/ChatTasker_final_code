// telegram_api.js
const cleanMessage = require('./cleanMessage');
const saveMessage = require('./saveMessage');

exports.main = async (req, res) => {
  try {
    const body = req.body || JSON.parse(req.body); // pour DigitalOcean/AWS
    const text = body.message?.text;
    const sender = body.message?.chat?.id;

    if (text && sender) {
      const cleanedText = cleanMessage(text);
      await saveMessage('telegram', sender, cleanedText);
    }

    return res
      ? res.status(200).send('OK')
      : { statusCode: 200, body: 'OK' }; // pour compatibilité lambda
  } catch (err) {
    console.error('Erreur Telegram :', err);
    return res
      ? res.status(500).send('Error')
      : { statusCode: 500, body: 'Error' };
  }
};
