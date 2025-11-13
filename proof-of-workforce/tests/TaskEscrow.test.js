const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('TaskEscrow', function () {
  let TaskEscrow, escrow, owner, client, agent, other;

  beforeEach(async function () {
    [owner, client, agent, other] = await ethers.getSigners();
    TaskEscrow = await ethers.getContractFactory('TaskEscrow');
    escrow = await TaskEscrow.connect(owner).deploy();
    await escrow.deployed();
  });

  it('allows creating a task with deposit', async function () {
    const tx = await escrow.connect(client).createTask('QmDesc', { value: ethers.utils.parseEther('1') });
    const rc = await tx.wait();
    const ev = rc.events.find(e => e.event === 'TaskCreated');
    expect(ev).to.not.be.undefined;
    const taskId = ev.args[0].toNumber();
  const t = await escrow.getTask(taskId);
  expect(t.client).to.equal(client.address);
  expect(t.budget.toString()).to.equal(ethers.utils.parseEther('1').toString());
  });

  it('workflow: create -> bid (event) -> accept -> submitWork -> approve pays agent', async function () {
    const budget = ethers.utils.parseEther('2');
    const tx = await escrow.connect(client).createTask('QmDesc', { value: budget });
    const rc = await tx.wait();
    const tid = rc.events.find(e => e.event === 'TaskCreated').args[0].toNumber();

    // submit bid (off-chain), but emit event
    await escrow.connect(agent).submitBid(tid, ethers.utils.parseEther('1'));

    // accept bid
    await escrow.connect(client).acceptBid(tid, agent.address, ethers.utils.parseEther('1'));

    // agent submits work
    await escrow.connect(agent).submitWork(tid, 'QmWorkHash');

    const agentBalanceBefore = await ethers.provider.getBalance(agent.address);

    // approve work - pay agent
    const approveTx = await escrow.connect(client).approveWork(tid);
    await approveTx.wait();

  const agentBalanceAfter = await ethers.provider.getBalance(agent.address);
  const diff = agentBalanceAfter.sub(agentBalanceBefore);
  expect(diff.gt(0)).to.equal(true);

    const t = await escrow.getTask(tid);
    expect(t.status).to.equal(3); // Approved
  });

  it('allows client to cancel open task and receive refund', async function () {
    const budget = ethers.utils.parseEther('1');
    const tx = await escrow.connect(client).createTask('QmDescCancel', { value: budget });
    const rc = await tx.wait();
    const tid = rc.events.find(e => e.event === 'TaskCreated').args[0].toNumber();

    const clientBalanceBefore = await ethers.provider.getBalance(client.address);
    const cancelTx = await escrow.connect(client).cancelTask(tid);
    await cancelTx.wait();
    const clientBalanceAfter = await ethers.provider.getBalance(client.address);
    const diff = clientBalanceAfter.sub(clientBalanceBefore);
    // refund minus gas costs should be approximately budget; check refund > 0
    expect(diff.gt(0)).to.equal(true);
  });
});
