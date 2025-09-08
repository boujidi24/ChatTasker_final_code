// removeDuplicates.js
function removeDuplicates(messages) {
    const seen = new Set();
    return messages.filter(msg => {
      const key = msg.platform + msg.sender_id + msg.content;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  
  module.exports = removeDuplicates;
  