/**
 * Deploy compiled contract bytecode to Hedera testnet using @hashgraph/sdk
 * Expects compiled artifact at artifacts/contracts/TaskEscrow.sol/TaskEscrow.json
 * Writes CONTRACT_ID to stdout and optionally to .env (if --write-env passed)
 */
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, PrivateKey, ContractCreateFlow, AccountId } = require('@hashgraph/sdk');

async function main() {
  const artifactPath = path.join(__dirname, '..', 'artifacts', 'contracts', 'TaskEscrow.sol', 'TaskEscrow.json');
  if (!fs.existsSync(artifactPath)) {
    console.error('Artifact not found. Run npx hardhat compile first.');
    process.exit(1);
  }

  const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
  const bytecode = artifact.bytecode;

  const operatorId = process.env.HEDERA_ACCOUNT_ID;
  const operatorKey = process.env.HEDERA_PRIVATE_KEY;
  if (!operatorId || !operatorKey) {
    console.error('HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY must be set in .env');
    process.exit(1);
  }

  const client = Client.forTestnet();
  client.setOperator(AccountId.fromString(operatorId), PrivateKey.fromString(operatorKey));

  console.log('Deploying contract to Hedera testnet (this may take 10-20s)');
  const contractCreate = new ContractCreateFlow()
    .setBytecode(bytecode)
    .setGas(200_000);

  const tx = await contractCreate.execute(client);
  const receipt = await tx.getReceipt(client);
  const contractId = receipt.contractId;

  console.log('Deployed contract ID:', contractId.toString());

  if (process.argv.includes('--write-env')) {
    const envPath = path.join(__dirname, '..', '.env');
    let env = '';
    if (fs.existsSync(envPath)) env = fs.readFileSync(envPath, 'utf8');
    if (!/CONTRACT_ID=/.test(env)) env += `\nCONTRACT_ID=${contractId.toString()}\n`;
    fs.writeFileSync(envPath, env, 'utf8');
    console.log('Wrote CONTRACT_ID to .env');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
