/**
 * Create HCS topics used by the prototype:
 * - AGENT_REGISTRY_TOPIC
 * - TASK_FEED_TOPIC
 * - REPUTATION_TOPIC
 *
 * Writes a `blockchain/topics.json` file with the topic ids.
 */
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, PrivateKey, TopicCreateTransaction, TopicId, AccountId } = require('@hashgraph/sdk');

async function main() {
  const operatorId = process.env.HEDERA_ACCOUNT_ID;
  const operatorKey = process.env.HEDERA_PRIVATE_KEY;
  if (!operatorId || !operatorKey) {
    console.error('HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY required in .env');
    process.exit(1);
  }

  const client = Client.forTestnet();
  client.setOperator(AccountId.fromString(operatorId), PrivateKey.fromString(operatorKey));

  console.log('Creating HCS topics...');

  const names = ['AGENT_REGISTRY_TOPIC', 'TASK_FEED_TOPIC', 'REPUTATION_TOPIC'];
  const out = {};

  for (const name of names) {
    const tx = await new TopicCreateTransaction().execute(client);
    const receipt = await tx.getReceipt(client);
    out[name] = receipt.topicId.toString();
    console.log(`${name} -> ${out[name]}`);
  }

  const outDir = path.join(__dirname, '..', 'blockchain');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'topics.json'), JSON.stringify(out, null, 2), 'utf8');
  console.log('Wrote blockchain/topics.json');
}

main().catch((err) => { console.error(err); process.exit(1); });
