/**
 * Create an HTS NFT token and mint a sample badge. Writes blockchain/token.json with tokenId.
 * Requires HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY in .env
 */
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, PrivateKey, AccountId, TokenCreateTransaction, TokenType, TokenSupplyType, TokenMintTransaction } = require('@hashgraph/sdk');

async function main() {
  const operatorId = process.env.HEDERA_ACCOUNT_ID;
  const operatorKey = process.env.HEDERA_PRIVATE_KEY;
  if (!operatorId || !operatorKey) {
    console.error('HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY required in .env');
    process.exit(1);
  }
  const client = Client.forTestnet();
  client.setOperator(AccountId.fromString(operatorId), PrivateKey.fromString(operatorKey));

  console.log('Creating NFT token...');
  const tokenCreate = await new TokenCreateTransaction()
    .setTokenName('ProofOfWorkforceBadge')
    .setTokenSymbol('POW-BADGE')
    .setTokenType(TokenType.NonFungibleUnique)
    .setSupplyType(TokenSupplyType.Finite)
    .setDecimals(0)
    .setInitialSupply(0)
    .setMaxSupply(1000)
    .freezeWith(client);

  const txResponse = await tokenCreate.execute(client);
  const receipt = await txResponse.getReceipt(client);
  const tokenId = receipt.tokenId.toString();
  console.log('Created token', tokenId);

  // mint one NFT with metadata
  const mintTx = await new TokenMintTransaction()
    .setTokenId(receipt.tokenId)
    .setMetadata([Buffer.from('Badge:early-adopter')])
    .execute(client);
  const mintReceipt = await mintTx.getReceipt(client);
  console.log('Minted NFT, new serials:', mintReceipt.serials);

  const out = { tokenId };
  fs.writeFileSync(path.join(__dirname, 'token.json'), JSON.stringify(out, null, 2), 'utf8');
  console.log('Wrote blockchain/token.json');
}

main().catch((err) => { console.error(err); process.exit(1); });
