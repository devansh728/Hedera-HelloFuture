/**
 * Simple Express backend exposing endpoints wired to hedera-service.
 * Endpoints:
 * POST /tasks -> { descriptionHash, budgetWei }
 * POST /tasks/:id/accept -> { agent, amountWei }
 * POST /tasks/:id/submit -> { workHash }
 * POST /tasks/:id/approve -> {}
 */
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { executeContract, publishToTopic } = require('./hedera-service');

const app = express();
app.use(bodyParser.json());

const CONTRACT_ID = process.env.CONTRACT_ID;
const TASK_FEED_TOPIC = process.env.TASK_FEED_TOPIC;

if (!CONTRACT_ID) console.warn('CONTRACT_ID not set in .env — deploy before using');
if (!TASK_FEED_TOPIC) console.warn('TASK_FEED_TOPIC not set in .env — create topics first');

app.post('/tasks', async (req, res) => {
  try {
    const { descriptionHash, budgetWei } = req.body;
    if (!descriptionHash || !budgetWei) return res.status(400).send({ error: 'descriptionHash and budgetWei required' });

    // call createTask on contract
    const receipt = await executeContract(CONTRACT_ID, 'createTask', [descriptionHash], 200000, parseInt(budgetWei));

    // simple publication to HCS task feed
    const message = { type: 'new_task', descriptionHash, budgetWei, contract: CONTRACT_ID };
    if (TASK_FEED_TOPIC) await publishToTopic(TASK_FEED_TOPIC, message);

    res.send({ ok: true, receipt });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
});

app.post('/tasks/:id/accept', async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const { agent, amountWei } = req.body;
    if (!agent || !amountWei) return res.status(400).send({ error: 'agent and amountWei required' });

    const receipt = await executeContract(CONTRACT_ID, 'acceptBid', [taskId, agent, amountWei], 200000);
    // publish assignment
    if (TASK_FEED_TOPIC) await publishToTopic(TASK_FEED_TOPIC, { type: 'assign', taskId, agent, amountWei });
    res.send({ ok: true, receipt });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
});

app.post('/tasks/:id/submit', async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const { workHash } = req.body;
    if (!workHash) return res.status(400).send({ error: 'workHash required' });

    const receipt = await executeContract(CONTRACT_ID, 'submitWork', [taskId, workHash], 200000);
    if (TASK_FEED_TOPIC) await publishToTopic(TASK_FEED_TOPIC, { type: 'submitted', taskId, workHash });
    res.send({ ok: true, receipt });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
});

app.post('/tasks/:id/approve', async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const receipt = await executeContract(CONTRACT_ID, 'approveWork', [taskId], 200000);
    if (TASK_FEED_TOPIC) await publishToTopic(TASK_FEED_TOPIC, { type: 'approved', taskId });
    res.send({ ok: true, receipt });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Backend listening on http://localhost:${port}`));
