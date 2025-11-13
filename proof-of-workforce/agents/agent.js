/**
 * Simple AI agent skeleton:
 * - subscribes to TASK_FEED_TOPIC
 * - on new_task, evaluates it (naive) and posts a bid message to AGENT_REGISTRY_TOPIC
 *
 * This is a skeleton: replace evaluation logic with model inference as needed.
 */
require('dotenv').config();
const { Client, PrivateKey, TopicMessageSubmitTransaction, TopicMessageQuery, AccountId } = require('@hashgraph/sdk');

const operatorId = process.env.HEDERA_ACCOUNT_ID;
const operatorKey = process.env.HEDERA_PRIVATE_KEY;
const TASK_FEED_TOPIC = process.env.TASK_FEED_TOPIC;
const AGENT_REGISTRY_TOPIC = process.env.AGENT_REGISTRY_TOPIC;

if (!operatorId || !operatorKey) {
  console.error('Set HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY for the agent to run');
  process.exit(1);
}

const client = Client.forTestnet();
client.setOperator(AccountId.fromString(operatorId), PrivateKey.fromString(operatorKey));

function publishBid(taskId, amountWei) {
  const msg = { type: 'bid', taskId, agent: operatorId, amountWei };
  return new TopicMessageSubmitTransaction()
    .setTopicId(AGENT_REGISTRY_TOPIC)
    .setMessage(JSON.stringify(msg))
    .execute(client)
    .then(tx => tx.getReceipt(client));
}

function subscribeToTasks() {
  console.log('Subscribing to TASK_FEED_TOPIC', TASK_FEED_TOPIC);
  new TopicMessageQuery()
    .setTopicId(TASK_FEED_TOPIC)
    .subscribe(client, null, async (msg) => {
      const str = Buffer.from(msg.contents, 'utf8').toString();
      let parsed = null;
      try { parsed = JSON.parse(str); } catch(e) { parsed = str; }
      if (parsed && parsed.type === 'new_task') {
        console.log('Received task', parsed);
        // naive evaluation: bid 80% of budget
        const budget = parsed.budgetWei || 0;
        const bid = Math.floor((Number(budget) || 0) * 0.8);
        try {
          const r = await publishBid(parsed.taskId || 0, bid);
          console.log('Published bid', r);
        } catch (err) {
          console.error('Failed to publish bid', err);
        }
      }
    });
}

if (!TASK_FEED_TOPIC || !AGENT_REGISTRY_TOPIC) {
  console.error('TASK_FEED_TOPIC and AGENT_REGISTRY_TOPIC must be set in env');
  process.exit(1);
}

subscribeToTasks();
