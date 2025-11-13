/**
 * Simple HCS listener that subscribes to a topic and forwards messages to a handler
 * Usage: set env HEDERA_ACCOUNT_ID / HEDERA_PRIVATE_KEY and pass topic id
 */
require('dotenv').config();
const { Client, PrivateKey, AccountId, TopicMessageQuery } = require('@hashgraph/sdk');

const operatorId = process.env.HEDERA_ACCOUNT_ID;
const operatorKey = process.env.HEDERA_PRIVATE_KEY;
if (!operatorId || !operatorKey) throw new Error('Set HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY');

const client = Client.forTestnet();
client.setOperator(AccountId.fromString(operatorId), PrivateKey.fromString(operatorKey));

function subscribe(topicId, onMessage) {
  console.log('Subscribing to topic', topicId);
  new TopicMessageQuery()
    .setTopicId(topicId)
    .subscribe(client, null, (msg) => {
      try {
        const str = Buffer.from(msg.contents, 'utf8').toString();
        let parsed = null;
        try { parsed = JSON.parse(str); } catch(e) { parsed = str; }
        onMessage(parsed, msg);
      } catch (err) {
        console.error('Failed to handle message', err);
      }
    });
}

module.exports = { subscribe };
