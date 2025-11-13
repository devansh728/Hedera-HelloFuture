/**
 * Lightweight Hedera service helpers used by the backend. Uses @hashgraph/sdk and ethers for ABI encoding.
 * Provides: callContract, executeContract (payable), publishToTopic, getTopicMessages (simple reader)
 */
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, PrivateKey, AccountId, ContractExecuteTransaction, ContractFunctionParameters, Hbar, TopicMessageSubmitTransaction } = require('@hashgraph/sdk');
const { ethers } = require('ethers');

const operatorId = process.env.HEDERA_ACCOUNT_ID;
const operatorKey = process.env.HEDERA_PRIVATE_KEY;
if (!operatorId || !operatorKey) {
  console.warn('HEDERA_ACCOUNT_ID/HEDERA_PRIVATE_KEY not set; hedera-service will fail until set');
}

const client = Client.forTestnet();
if (operatorId && operatorKey) client.setOperator(AccountId.fromString(operatorId), PrivateKey.fromString(operatorKey));

function loadAbi() {
  const artifactPath = path.join(__dirname, '..', 'artifacts', 'contracts', 'TaskEscrow.sol', 'TaskEscrow.json');
  if (!fs.existsSync(artifactPath)) throw new Error('ABI artifact not found; run hardhat compile');
  const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
  return artifact.abi;
}

async function executeContract(contractId, functionName, params = [], gas = 200000, payable = 0) {
  const abi = loadAbi();
  const iface = new ethers.utils.Interface(abi);
  const data = iface.encodeFunctionData(functionName, params);

  const tx = new ContractExecuteTransaction()
    .setContractId(contractId)
    .setGas(gas)
    .setFunctionParameters(Buffer.from(data.slice(2), 'hex'));

  if (payable && payable > 0) tx.setPayableAmount(new Hbar(payable / 1e8)); // best-effort: expects tinybars mapping

  const response = await tx.execute(client);
  const receipt = await response.getReceipt(client);
  return receipt;
}

async function publishToTopic(topicId, message) {
  const tx = await new TopicMessageSubmitTransaction()
    .setTopicId(topicId)
    .setMessage(JSON.stringify(message))
    .execute(client);
  const receipt = await tx.getReceipt(client);
  return receipt;
}

module.exports = {
  client,
  executeContract,
  publishToTopic,
};
