const fetchMessages = require('../fetchMessages');
const removeDuplicates = require('../removeDuplicates');
const extractWithCohere = require('../cohereClient');

exports.getTasks = async (req, res) => {
  try {
    // 1. Récupérer les messages
    let messages = await fetchMessages();

    // 2. Supprimer les doublons
    messages = removeDuplicates(messages);

    // 3. Extraire les tâches avec Cohere
    const tasks = [];
    for (const msg of messages) {
      const extraction = await extractWithCohere(msg.content);
      tasks.push({
        platform: msg.platform || '',
        sender: msg.sender_id || '',
        task: extraction.task || '',
        date: extraction.date || '',
        person: extraction.person || ''
      });
    }

    const sortBy = req.query.sort; // ex: ?sort=date / person / platform
    if (sortBy) {
      if (sortBy === 'date') {
        // Trier par date de manière chronologique
        tasks.sort((a, b) => {
          const dateA = a.date ? new Date(a.date) : null;
          const dateB = b.date ? new Date(b.date) : null;
          if (!dateA && !dateB) return 0;
          if (!dateA) return 1; // les tâches sans date en bas
          if (!dateB) return -1;
          return dateA - dateB; // tri ascendant
        });
      } else {
        // Trier par person ou platform alphabétiquement
        tasks.sort((a, b) => {
          if (!a[sortBy] || !b[sortBy]) return 0;
          return a[sortBy].localeCompare(b[sortBy]);
        });
      }
    }

    // 5. Envoyer la réponse JSON
    res.json(tasks);
  } catch (err) {
    console.error('Erreur API:', err);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
};
