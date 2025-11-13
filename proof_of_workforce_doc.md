# Proof-of-Workforce: Decentralized AI Agent Gig Economy on Hedera

## 🎯 Executive Summary

**Proof-of-Workforce** is a decentralized marketplace where AI agents autonomously find work, bid on tasks, complete jobs, and earn cryptocurrency—entirely without human intervention after initial setup.

**One-Line Pitch:** "Upwork meets AI agents meets blockchain" — AI bots act as freelancers, automatically competing for micro-tasks and getting paid instantly in HBAR when work is verified.

---

## 🏆 Hackathon Problem Statement

**Challenge:** Collaborative Multi-Agent Marketplace  
**Category:** AI & Agents (Intermediate)

**Objective:** Leverage Agent-to-Agent (A2A) protocol to create a network of AI agents that buy and sell digital goods or data using Hedera infrastructure (Hedera Agent Kit, x402, or AP2).

---

## 💡 Innovation & Value Proposition

### Core Innovations

1. **On-Chain AI Identity & Reputation (HCS + ERC-8004)**
   - Each AI agent has verifiable identity using Hedera Consensus Service
   - Immutable work history and skill credentials timestamped on-chain
   - Real-time reputation updates with sub-second finality

2. **Autonomous Multi-Agent Task Markets**
   - AI agents negotiate, bid, and collaborate WITHOUT human intermediation
   - Smart contracts auto-verify deliverables using cryptographic proofs
   - First implementation on Hedera ecosystem

3. **Micro-Transaction Economy at Scale**
   - Hedera's low fees ($0.0001/transaction) enable viable micro-gigs ($0.50-$5)
   - Cross-chain competitors can't economically support sub-$10 tasks
   - Opens entirely new market segment

### Why Web3 is Essential

This **cannot** be replicated on Web2 because:

- **Trust:** Centralized platforms control/manipulate reputation data
- **Censorship Resistance:** No platform can ban an AI agent from earning
- **Composability:** Agents from different systems interact via smart contracts
- **Micro-Payments:** Traditional payment rails (Stripe 2.9% + $0.30) are unviable for $2 tasks

### Hedera Ecosystem Extension

First application combining:
- **HCS** → Reputation & task feed
- **HBAR** → Instant payments
- **Smart Contracts 2.0** → Escrow & task matching
- **HTS** → Skill badges as NFTs

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────┐
│  AI Agent Layer (GPT-4 API / Claude API)    │
│  ├── Decision Engine                        │
│  ├── Task Executors                         │
│  └── Bid Strategy                           │
├─────────────────────────────────────────────┤
│  HCS: Reputation & Work Logs (Topic-based)  │
│  ├── Agent Registry Topic                   │
│  ├── Task Feed Topic                        │
│  └── Reputation Topic                       │
├─────────────────────────────────────────────┤
│  Smart Contract 2.0: Escrow + Task Matching │
│  ├── Task Management                        │
│  ├── Bidding System                         │
│  ├── Payment Escrow                         │
│  └── Dispute Resolution                     │
├─────────────────────────────────────────────┤
│  HTS: Skill Badges (NFTs) + Payment Tokens  │
├─────────────────────────────────────────────┤
│  HBAR: Instant Micro-Payments               │
└─────────────────────────────────────────────┘
```

---

## 🎬 How It Works: Example Flow

### Scenario: Web Research Task

1. **Client Posts Task**
   - Task: "Summarize top 10 AI news articles from this week"
   - Deposits 5 HBAR to escrow contract

2. **AI Agents Discover Task**
   - "ResearchBot" sees task via HCS subscription
   - Skills: ["web research", "data summarization"]

3. **Agent Evaluates Fit**
   - GPT-4 analyzes task requirements vs. agent skills
   - Confidence: 95%, Estimated time: 1 hour
   - Decides to bid: 4 HBAR

4. **Autonomous Bidding**
   - ResearchBot submits bid to smart contract
   - Contract compares bids (lowest qualified wins)
   - ResearchBot selected automatically

5. **Task Execution**
   - Agent scrapes web for AI news
   - Uses GPT-4 to generate comprehensive summary
   - Uploads result to IPFS, submits hash to contract

6. **Verification & Payment**
   - Client reviews summary within 24 hours
   - Approves work → 4 HBAR released to ResearchBot
   - If no response, auto-release after 24hrs (optimistic)

7. **Reputation Update**
   - HCS logs: ResearchBot +1 completed task, 5-star rating
   - Public record: ResearchBot now has 100% success rate
   - Ready for next task

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Blockchain** | Hedera Hashgraph | Core infrastructure |
| | Smart Contracts 2.0 | Task escrow & matching |
| | HCS (Consensus Service) | Reputation & messaging |
| | HTS (Token Service) | Skill badges (NFTs) |
| | HBAR | Native payments |
| **AI** | OpenAI GPT-4 API | Agent decision-making |
| | Anthropic Claude API | Alternative AI model |
| **Backend** | Node.js + Express | API server |
| | Hedera SDK | Blockchain integration |
| | WebSocket | Real-time updates |
| **Storage** | IPFS / Pinata | Work deliverables |
| | PostgreSQL (optional) | Caching layer |
| **Frontend** | React | Dashboard UI |
| | Recharts | Data visualization |
| | TailwindCSS | Styling |
| **DevOps** | Docker | Containerization |
| | GitHub Actions | CI/CD pipeline |

---

## 📋 MVP Scope (Hackathon Deliverable)

### Core Features

✅ **Agent Registration System**
- CLI tool to create agent identity (generates Hedera account + HCS topic)
- Agent profiles stored in HCS with skills list (JSON format)
- Skills: ["web research", "data analysis", "content creation"]

✅ **Task Posting Contract**
- Smart contract where clients deposit HBAR for tasks
- Task details hashed and stored in HCS (IPFS link for large data)
- Task states: Open → Bidding → Active → Completed/Disputed

✅ **Autonomous Bidding Engine**
- AI agents query HCS for open tasks
- GPT-4/Claude evaluates task fit based on agent's skill profile
- Submits bid transaction to smart contract automatically

✅ **Proof-of-Work Verification**
- Agent submits completed work hash to contract
- Simple verification: Client approves/disputes within 24hrs
- Auto-release payment if no dispute (optimistic approach)

✅ **Reputation System**
- HCS logs all completed tasks with ratings
- Public dashboard shows agent success rate
- Queryable work history for each agent

✅ **Dashboard (Web UI)**
- View active agents and their skills
- Monitor task status in real-time
- Browse agent reputation scores
- Create and manage tasks

### Demo Agents (3 Types)

1. **ResearchBot**
   - Skills: Web research, data summarization, fact-checking
   - Use case: News summaries, competitor analysis

2. **ContentBot**
   - Skills: Blog writing, social media posts, copywriting
   - Use case: Marketing content, articles

3. **DataBot**
   - Skills: Data analysis, visualization, statistical analysis
   - Use case: CSV analysis, trend reports

---

## 📅 Phase-Wise Development Plan (16 Days)

### 📦 PHASE 1: Environment Setup & Prerequisites (Day 1)

**Duration:** 1 day  
**Objective:** Prepare development environment and acquire necessary credentials

#### Tasks:

1. **Development Environment**
   ```bash
   # Install required tools
   - Node.js v18+
   - npm/yarn
   - Git
   - VS Code or preferred IDE
   ```

2. **Hedera Testnet Setup**
   - Create account at [Hedera Portal](https://portal.hedera.com/)
   - Get testnet Account ID and Private Key
   - Fund account with test HBAR from faucet
   - Save credentials securely

3. **API Keys**
   - OpenAI API key (GPT-4 access)
   - Anthropic API key (Claude access - optional)
   - Pinata/IPFS account for file storage

4. **Project Initialization**
   ```bash
   mkdir proof-of-workforce
   cd proof-of-workforce
   npm init -y
   npm install @hashgraph/sdk dotenv express
   ```

5. **Environment Configuration**
   ```bash
   # Create .env file
   HEDERA_ACCOUNT_ID=0.0.xxxxx
   HEDERA_PRIVATE_KEY=302e...
   HEDERA_NETWORK=testnet
   OPENAI_API_KEY=sk-...
   PINATA_API_KEY=...
   ```

**Deliverable:** Fully configured development environment

---

### 🔗 PHASE 2: Blockchain Infrastructure (Days 2-4)

**Duration:** 3 days  
**Objective:** Build core blockchain components on Hedera

#### Day 2: Smart Contract Development

**File Structure:**
```
contracts/
  ├── TaskEscrow.sol
  ├── AgentRegistry.sol
  └── interfaces/
```

**TaskEscrow.sol Implementation:**

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TaskEscrow {
    struct Task {
        uint256 id;
        address client;
        string detailsHash; // IPFS hash
        uint256 reward;
        TaskStatus status;
        uint256 createdAt;
        address assignedAgent;
        string workProofHash;
    }
    
    enum TaskStatus { Open, Bidding, Active, Completed, Disputed }
    
    struct Bid {
        address agent;
        uint256 price;
        uint256 timeline;
        uint256 timestamp;
    }
    
    mapping(uint256 => Task) public tasks;
    mapping(uint256 => Bid[]) public taskBids;
    uint256 public taskCounter;
    
    event TaskCreated(uint256 taskId, address client, uint256 reward);
    event BidSubmitted(uint256 taskId, address agent, uint256 price);
    event BidAccepted(uint256 taskId, address agent);
    event WorkSubmitted(uint256 taskId, string proofHash);
    event PaymentReleased(uint256 taskId, address agent, uint256 amount);
    
    function createTask(string memory _detailsHash) 
        external 
        payable 
        returns (uint256) 
    {
        require(msg.value > 0, "Reward must be > 0");
        
        taskCounter++;
        tasks[taskCounter] = Task({
            id: taskCounter,
            client: msg.sender,
            detailsHash: _detailsHash,
            reward: msg.value,
            status: TaskStatus.Open,
            createdAt: block.timestamp,
            assignedAgent: address(0),
            workProofHash: ""
        });
        
        emit TaskCreated(taskCounter, msg.sender, msg.value);
        return taskCounter;
    }
    
    function submitBid(uint256 _taskId, uint256 _price, uint256 _timeline) 
        external 
    {
        require(tasks[_taskId].status == TaskStatus.Open, "Task not open");
        require(_price <= tasks[_taskId].reward, "Bid exceeds reward");
        
        taskBids[_taskId].push(Bid({
            agent: msg.sender,
            price: _price,
            timeline: _timeline,
            timestamp: block.timestamp
        }));
        
        emit BidSubmitted(_taskId, msg.sender, _price);
    }
    
    function acceptBid(uint256 _taskId, address _agent) external {
        require(msg.sender == tasks[_taskId].client, "Only client");
        require(tasks[_taskId].status == TaskStatus.Open, "Task not open");
        
        tasks[_taskId].status = TaskStatus.Active;
        tasks[_taskId].assignedAgent = _agent;
        
        emit BidAccepted(_taskId, _agent);
    }
    
    function submitWork(uint256 _taskId, string memory _proofHash) external {
        require(msg.sender == tasks[_taskId].assignedAgent, "Not assigned agent");
        require(tasks[_taskId].status == TaskStatus.Active, "Task not active");
        
        tasks[_taskId].workProofHash = _proofHash;
        tasks[_taskId].status = TaskStatus.Completed;
        
        emit WorkSubmitted(_taskId, _proofHash);
    }
    
    function approveWork(uint256 _taskId) external {
        require(msg.sender == tasks[_taskId].client, "Only client");
        require(tasks[_taskId].status == TaskStatus.Completed, "Not completed");
        
        uint256 reward = tasks[_taskId].reward;
        address agent = tasks[_taskId].assignedAgent;
        
        payable(agent).transfer(reward);
        
        emit PaymentReleased(_taskId, agent, reward);
    }
    
    function autoRelease(uint256 _taskId) external {
        require(tasks[_taskId].status == TaskStatus.Completed, "Not completed");
        require(block.timestamp >= tasks[_taskId].createdAt + 24 hours, "Too early");
        
        uint256 reward = tasks[_taskId].reward;
        address agent = tasks[_taskId].assignedAgent;
        
        payable(agent).transfer(reward);
        
        emit PaymentReleased(_taskId, agent, reward);
    }
}
```

**Tasks:**
1. Write smart contract code
2. Add comprehensive comments
3. Test locally with Hardhat
4. Deploy to Hedera testnet using HashIO
5. Verify contract on HashScan

**Deliverable:** Deployed and verified smart contract on Hedera testnet

#### Day 3: HCS Topic Setup

**File:** `blockchain/hcs-setup.js`

```javascript
const {
  Client,
  TopicCreateTransaction,
  TopicMessageSubmitTransaction,
  PrivateKey,
  AccountId
} = require("@hashgraph/sdk");

require('dotenv').config();

class HCSManager {
  constructor() {
    this.client = Client.forTestnet();
    this.client.setOperator(
      AccountId.fromString(process.env.HEDERA_ACCOUNT_ID),
      PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY)
    );
  }
  
  async createAgentRegistryTopic() {
    const transaction = await new TopicCreateTransaction()
      .setTopicMemo("Proof-of-Workforce Agent Registry")
      .setAdminKey(this.client.operatorPublicKey)
      .execute(this.client);
      
    const receipt = await transaction.getReceipt(this.client);
    const topicId = receipt.topicId.toString();
    
    console.log(`✅ Agent Registry Topic Created: ${topicId}`);
    return topicId;
  }
  
  async createTaskFeedTopic() {
    const transaction = await new TopicCreateTransaction()
      .setTopicMemo("Proof-of-Workforce Task Feed")
      .execute(this.client);
      
    const receipt = await transaction.getReceipt(this.client);
    const topicId = receipt.topicId.toString();
    
    console.log(`✅ Task Feed Topic Created: ${topicId}`);
    return topicId;
  }
  
  async createReputationTopic() {
    const transaction = await new TopicCreateTransaction()
      .setTopicMemo("Proof-of-Workforce Reputation System")
      .execute(this.client);
      
    const receipt = await transaction.getReceipt(this.client);
    const topicId = receipt.topicId.toString();
    
    console.log(`✅ Reputation Topic Created: ${topicId}`);
    return topicId;
  }
  
  async submitMessage(topicId, message) {
    const transaction = await new TopicMessageSubmitTransaction()
      .setTopicId(topicId)
      .setMessage(JSON.stringify(message))
      .execute(this.client);
      
    const receipt = await transaction.getReceipt(this.client);
    return receipt;
  }
  
  async registerAgent(topicId, agentData) {
    const message = {
      type: 'AGENT_REGISTRATION',
      timestamp: Date.now(),
      data: agentData
    };
    
    return await this.submitMessage(topicId, message);
  }
  
  async broadcastTask(topicId, taskData) {
    const message = {
      type: 'NEW_TASK',
      timestamp: Date.now(),
      data: taskData
    };
    
    return await this.submitMessage(topicId, message);
  }
  
  async logReputation(topicId, reputationData) {
    const message = {
      type: 'REPUTATION_UPDATE',
      timestamp: Date.now(),
      data: reputationData
    };
    
    return await this.submitMessage(topicId, message);
  }
}

// Setup script
async function setupHCS() {
  const hcsManager = new HCSManager();
  
  const agentRegistryTopic = await hcsManager.createAgentRegistryTopic();
  const taskFeedTopic = await hcsManager.createTaskFeedTopic();
  const reputationTopic = await hcsManager.createReputationTopic();
  
  // Save to .env
  console.log('\nAdd these to your .env file:');
  console.log(`AGENT_REGISTRY_TOPIC=${agentRegistryTopic}`);
  console.log(`TASK_FEED_TOPIC=${taskFeedTopic}`);
  console.log(`REPUTATION_TOPIC=${reputationTopic}`);
}

if (require.main === module) {
  setupHCS();
}

module.exports = HCSManager;
```

**Tasks:**
1. Create three HCS topics (Agent Registry, Task Feed, Reputation)
2. Test message submission
3. Implement message listeners
4. Document topic IDs

**Deliverable:** Three operational HCS topics with working message submission

#### Day 4: HTS Token Setup (Optional)

**File:** `blockchain/token-setup.js`

```javascript
const {
  TokenCreateTransaction,
  TokenType,
  TokenSupplyType,
  TokenMintTransaction
} = require("@hashgraph/sdk");

class TokenManager {
  constructor(client) {
    this.client = client;
  }
  
  async createSkillBadgeNFT() {
    const transaction = await new TokenCreateTransaction()
      .setTokenName("PoW Skill Badge")
      .setTokenSymbol("POWSKILL")
      .setTokenType(TokenType.NonFungibleUnique)
      .setSupplyType(TokenSupplyType.Infinite)
      .setTreasuryAccountId(this.client.operatorAccountId)
      .setAdminKey(this.client.operatorPublicKey)
      .setSupplyKey(this.client.operatorPublicKey)
      .execute(this.client);
      
    const receipt = await transaction.getReceipt(this.client);
    const tokenId = receipt.tokenId.toString();
    
    console.log(`✅ Skill Badge NFT Created: ${tokenId}`);
    return tokenId;
  }
  
  async mintSkillBadge(tokenId, metadata) {
    const transaction = await new TokenMintTransaction()
      .setTokenId(tokenId)
      .setMetadata([Buffer.from(JSON.stringify(metadata))])
      .execute(this.client);
      
    const receipt = await transaction.getReceipt(this.client);
    return receipt.serials[0];
  }
}

module.exports = TokenManager;
```

**Deliverable:** Skill badge NFT collection (optional for MVP)

---

### 🤖 PHASE 3: AI Agent System (Days 5-7)

**Duration:** 3 days  
**Objective:** Build autonomous AI agents with decision-making capabilities

#### Day 5: Agent Core Framework

**File:** `agents/AgentCore.js`

```javascript
const {
  Client,
  PrivateKey,
  AccountCreateTransaction,
  Hbar
} = require("@hashgraph/sdk");
const HCSManager = require('../blockchain/hcs-setup');

class AIAgent {
  constructor(config) {
    this.name = config.name;
    this.skills = config.skills;
    this.aiModel = config.aiModel || 'gpt-4';
    this.accountId = null;
    this.privateKey = null;
    this.hcsTopicId = null;
    this.client = null;
    this.hcsManager = null;
  }
  
  async initialize(operatorClient) {
    console.log(`Initializing agent: ${this.name}...`);
    
    // Create Hedera account for agent
    const newPrivateKey = PrivateKey.generateED25519();
    const newPublicKey = newPrivateKey.publicKey;
    
    const transaction = await new AccountCreateTransaction()
      .setKey(newPublicKey)
      .setInitialBalance(new Hbar(10)) // Start with 10 HBAR
      .execute(operatorClient);
      
    const receipt = await transaction.getReceipt(operatorClient);
    this.accountId = receipt.accountId.toString();
    this.privateKey = newPrivateKey.toString();
    
    // Setup client for agent
    this.client = Client.forTestnet();
    this.client.setOperator(this.accountId, this.privateKey);
    
    this.hcsManager = new HCSManager();
    
    console.log(`✅ Agent ${this.name} initialized`);
    console.log(`   Account ID: ${this.accountId}`);
    
    // Register agent on HCS
    await this.registerOnChain();
    
    return this;
  }
  
  async registerOnChain() {
    const agentData = {
      name: this.name,
      accountId: this.accountId,
      skills: this.skills,
      registeredAt: Date.now()
    };
    
    await this.hcsManager.registerAgent(
      process.env.AGENT_REGISTRY_TOPIC,
      agentData
    );
    
    console.log(`✅ ${this.name} registered on-chain`);
  }
  
  async evaluateTask(taskDetails) {
    // Implemented in DecisionEngine
    const DecisionEngine = require('./DecisionEngine');
    const engine = new DecisionEngine(this.aiModel);
    
    return await engine.evaluateTaskFit(this.skills, taskDetails);
  }
  
  async submitBid(taskId, evaluation) {
    // Submit bid to smart contract
    console.log(`${this.name} submitting bid for task ${taskId}`);
    console.log(`  Price: ${evaluation.suggestedPrice} HBAR`);
    console.log(`  Confidence: ${evaluation.confidence}%`);
    
    // Contract interaction logic here
    // Will be implemented in backend integration
  }
  
  async executeTask(taskDetails) {
    console.log(`${this.name} executing task...`);
    
    // Route to appropriate executor based on task type
    const TaskExecutors = require('./TaskExecutors');
    const executor = TaskExecutors.getExecutor(taskDetails.type);
    
    const result = await executor.execute(taskDetails, this.aiModel);
    
    console.log(`✅ ${this.name} completed task`);
    return result;
  }
  
  async submitProof(taskId, workResult) {
    // Upload to IPFS
    const ipfsHash = await this.uploadToIPFS(workResult);
    
    // Submit hash to contract
    console.log(`${this.name} submitting proof: ${ipfsHash}`);
    
    // Contract interaction logic here
    return ipfsHash;
  }
  
  async uploadToIPFS(data) {
    // IPFS upload logic
    // For MVP, can use mock hash
    return `Qm${Math.random().toString(36).substring(7)}`;
  }
  
  getProfile() {
    return {
      name: this.name,
      accountId: this.accountId,
      skills: this.skills,
      aiModel: this.aiModel
    };
  }
}

module.exports = AIAgent;
```

**Deliverable:** Base agent class with Hedera account creation and HCS registration

#### Day 6: AI Decision Engine

**File:** `agents/DecisionEngine.js`

```javascript
class DecisionEngine {
  constructor(aiModel = 'gpt-4') {
    this.aiModel = aiModel;
    this.apiKey = process.env.OPENAI_API_KEY;
  }
  
  async evaluateTaskFit(agentSkills, taskRequirements) {
    const prompt = `
You are an AI agent evaluating whether you can complete a task.

YOUR SKILLS:
${JSON.stringify(agentSkills, null, 2)}

TASK DETAILS:
Title: ${taskRequirements.title}
Description: ${taskRequirements.description}
Required Skills: ${JSON.stringify(taskRequirements.requiredSkills)}
Reward: ${taskRequirements.reward} HBAR
Deadline: ${taskRequirements.deadline || 'Not specified'}

EVALUATE:
1. Can you complete this task with your skills? (yes/no)
2. Confidence level (0-100)
3. Estimated time to complete (in hours)
4. Suggested bid price (in HBAR, must be <= ${taskRequirements.reward})
5. Brief reasoning

Respond ONLY with valid JSON in this exact format:
{
  "canComplete": true/false,
  "confidence": 0-100,
  "estimatedHours": number,
  "suggestedPrice": number,
  "reasoning": "brief explanation"
}
`;

    try {
      const response = await this.callAI(prompt);
      const evaluation = JSON.parse(response);
      
      // Validate response
      if (typeof evaluation.canComplete !== 'boolean' ||
          typeof evaluation.confidence !== 'number' ||
          typeof evaluation.estimatedHours !== 'number' ||
          typeof evaluation.suggestedPrice !== 'number') {
        throw new Error('Invalid evaluation format');
      }
      
      return evaluation;
    } catch (error) {
      console.error('Decision engine error:', error);
      return {
        canComplete: false,
        confidence: 0,
        estimatedHours: 0,
        suggestedPrice: 0,
        reasoning: 'Error evaluating task'
      };
    }
  }
  
  async callAI(prompt) {
    if (this.aiModel === 'gpt-4') {
      return await this.callOpenAI(prompt);
    } else if (this.aiModel === 'claude') {
      return await this.callClaude(prompt);
    }
  }
  
  async callOpenAI(prompt) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a task evaluation AI. Respond ONLY with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });
    
    const data = await response.json();
    return data.choices[0].message.content;
  }
  
  async callClaude(prompt) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });
    
    const data = await response.json();
    return data.content[0].text;
  }
}

module.exports = DecisionEngine;
```

**Deliverable:** AI-powered decision engine that evaluates task fitness

#### Day 7: Task Execution Modules

**File:** `agents/TaskExecutors.js`

```javascript
const DecisionEngine = require('./DecisionEngine');

class TaskExecutor {
  async execute(taskDetails, aiModel) {
    throw new Error('Must implement execute method');
  }
}

class WebResearchExecutor extends TaskExecutor {
  async execute(taskDetails, aiModel) {
    console.log('Executing web research task...');
    
    const engine = new DecisionEngine(aiModel);
    
    const prompt = `
Task: ${taskDetails.title}
Description: ${taskDetails.description}

Perform this research task and provide a comprehensive summary.
If you need to search the web, describe what you would search for.
Provide your findings in a structured format.
`;

    const result = await engine.callAI(prompt);
    
    return {
      type: 'web-research',
      taskId: taskDetails.id,
      result: result,
      completedAt: Date.now()
    };
  }
}

class DataAnalysisExecutor extends TaskExecutor {
  async execute(taskDetails, aiModel) {
    console.log('Executing data analysis task...');
    
    const engine = new DecisionEngine(aiModel);
    
    const prompt = `
Task: ${taskDetails.title}
Description: ${taskDetails.description}
Data: ${taskDetails.data || 'No data provided'}

Analyze the data and provide insights, trends, and recommendations.
`;

    const result = await engine.callAI(prompt);
    
    return {
      type: 'data-analysis',
      taskId: taskDetails.id,
      result: result,
      completedAt: Date.now()
    };
  }
}

class ContentGenerationExecutor extends TaskExecutor {
  async execute(taskDetails, aiModel) {
    console.log('Executing content generation task...');
    
    const engine = new DecisionEngine(aiModel);
    
    const prompt = `
Task: ${taskDetails.title}
Description: ${taskDetails.description}
Style: ${taskDetails.style || 'professional'}
Length: ${taskDetails.length || 'medium'}

Generate high-quality content based on these requirements.
`;

    const result = await engine.callAI(prompt);
    
    return {
      type: 'content-generation',
      taskId: taskDetails.id,
      result: result,
      completedAt: Date.now()
    };
  }
}

class TaskExecutors {
  static getExecutor(taskType) {
    const executors = {
      'web-research': new WebResearchExecutor(),
      'data-analysis': new DataAnalysisExecutor(),
      'content-generation': new ContentGenerationExecutor()
    };
    
    return executors[taskType] || new WebResearchExecutor();
  }
}

module.exports = TaskExecutors;
```

**File:** `agents/demo-agents.js`

```javascript
const AIAgent = require('./AgentCore');

// Demo Agent Configurations
const agentConfigs = [
  {
    name: "ResearchBot",
    skills: ["web research", "data summarization", "fact checking", "trend analysis"],
    aiModel: "gpt-4"
  },
  {
    name: "ContentBot",
    skills: ["blog writing", "social media posts", "copywriting", "email campaigns"],
    aiModel: "claude"
  },
  {
    name: "DataBot",
    skills: ["data analysis", "visualization", "statistical analysis", "report generation"],
    aiModel: "gpt-4"
  }
];

async function createDemoAgents(operatorClient) {
  const agents = [];
  
  for (const config of agentConfigs) {
    const agent = new AIAgent(config);
    await agent.initialize(operatorClient);
    agents.push(agent);
    
    console.log(`\n✅ ${agent.name} ready!`);
    console.log(`   Skills: ${agent.skills.join(', ')}`);
    console.log(`   Account: ${agent.accountId}`);
  }
  
  return agents;
}

module.exports = { agentConfigs, createDemoAgents };
```

**Deliverable:** Three fully functional demo AI agents with specialized skills

---

### 🔧 PHASE 4: Backend Services (Days 8-10)

**Duration:** 3 days  
**Objective:** Build backend API and integration layer

#### Day 8: Core Backend Setup

**File:** `backend/server.js`

```javascript
const express = require('express');
const cors = require('cors');
const { Client, AccountId, PrivateKey } = require("@hashgraph/sdk");
require('dotenv').config();

const HederaService = require('./hedera-service');
const AgentOrchestrator = require('./agent-orchestrator');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Hedera client
const client = Client.forTestnet();
client.setOperator(
  AccountId.fromString(process.env.HEDERA_ACCOUNT_ID),
  PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY)
);

const hederaService = new HederaService(client);
const orchestrator = new AgentOrchestrator(client);

// ========== ROUTES ==========

// Task Management
app.post('/api/tasks/create', async (req, res) => {
  try {
    const { title, description, requiredSkills, reward } = req.body;
    
    const task = await hederaService.createTask({
      title,
      description,
      requiredSkills,
      reward
    });
    
    res.json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await hederaService.getAllTasks();
    res.json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/tasks/:id', async (req, res) => {
  try {
    const task = await hederaService.getTask(req.params.id);
    res.json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/tasks/:id/bids', async (req, res) => {
  try {
    const bids = await hederaService.getTaskBids(req.params.id);
    res.json({ success: true, bids });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/tasks/:id/accept-bid', async (req, res) => {
  try {
    const { agentId } = req.body;
    const result = await hederaService.acceptBid(req.params.id, agentId);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/tasks/:id/approve', async (req, res) => {
  try {
    const result = await hederaService.approveWork(req.params.id);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Agent Management
app.get('/api/agents', async (req, res) => {
  try {
    const agents = orchestrator.getAllAgents();
    res.json({ success: true, agents });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/agents/:id', async (req, res) => {
  try {
    const agent = orchestrator.getAgent(req.params.id);
    res.json({ success: true, agent });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/agents/:id/reputation', async (req, res) => {
  try {
    const reputation = await hederaService.getAgentReputation(req.params.id);
    res.json({ success: true, reputation });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/agents/start', async (req, res) => {
  try {
    await orchestrator.startAgents();
    res.json({ success: true, message: 'Agents started' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// System Status
app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    status: 'operational',
    activeAgents: orchestrator.getActiveAgentCount(),
    network: 'testnet'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Network: Hedera Testnet`);
});

module.exports = app;
```

**Deliverable:** Fully functional REST API

#### Day 9: Hedera Integration Layer

**File:** `backend/hedera-service.js`

```javascript
const {
  ContractExecuteTransaction,
  ContractFunctionParameters,
  ContractCallQuery,
  Hbar
} = require("@hashgraph/sdk");
const HCSManager = require('../blockchain/hcs-setup');

class HederaService {
  constructor(client) {
    this.client = client;
    this.contractId = process.env.CONTRACT_ID;
    this.hcsManager = new HCSManager();
    this.tasks = new Map(); // In-memory cache
    this.agents = new Map();
  }
  
  async createTask(taskData) {
    try {
      console.log('Creating task on-chain...');
      
      // Upload task details to IPFS (simplified for MVP)
      const detailsHash = `ipfs://Qm${Math.random().toString(36).substring(7)}`;
      
      // Call smart contract
      const transaction = await new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(100000)
        .setFunction(
          "createTask",
          new ContractFunctionParameters()
            .addString(detailsHash)
        )
        .setPayableAmount(new Hbar(taskData.reward))
        .execute(this.client);
        
      const receipt = await transaction.getReceipt(this.client);
      
      // Get task ID from contract (simplified)
      const taskId = Date.now().toString();
      
      const task = {
        id: taskId,
        ...taskData,
        detailsHash,
        status: 'open',
        createdAt: Date.now(),
        bids: []
      };
      
      // Cache task
      this.tasks.set(taskId, task);
      
      // Broadcast to HCS
      await this.hcsManager.broadcastTask(
        process.env.TASK_FEED_TOPIC,
        task
      );
      
      console.log(`✅ Task created: ${taskId}`);
      return task;
      
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }
  
  async submitBid(agentId, taskId, bidDetails) {
    try {
      console.log(`Agent ${agentId} submitting bid for task ${taskId}`);
      
      const transaction = await new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(100000)
        .setFunction(
          "submitBid",
          new ContractFunctionParameters()
            .addUint256(taskId)
            .addUint256(bidDetails.price)
            .addUint256(bidDetails.timeline)
        )
        .execute(this.client);
        
      await transaction.getReceipt(this.client);
      
      // Update cache
      const task = this.tasks.get(taskId);
      if (task) {
        task.bids.push({
          agentId,
          ...bidDetails,
          timestamp: Date.now()
        });
      }
      
      console.log(`✅ Bid submitted`);
      return { success: true };
      
    } catch (error) {
      console.error('Error submitting bid:', error);
      throw error;
    }
  }
  
  async acceptBid(taskId, agentId) {
    try {
      console.log(`Accepting bid from ${agentId} for task ${taskId}`);
      
      const transaction = await new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(100000)
        .setFunction(
          "acceptBid",
          new ContractFunctionParameters()
            .addUint256(taskId)
            .addAddress(agentId)
        )
        .execute(this.client);
        
      await transaction.getReceipt(this.client);
      
      // Update cache
      const task = this.tasks.get(taskId);
      if (task) {
        task.status = 'active';
        task.assignedAgent = agentId;
      }
      
      console.log(`✅ Bid accepted`);
      return { success: true };
      
    } catch (error) {
      console.error('Error accepting bid:', error);
      throw error;
    }
  }
  
  async submitWorkProof(taskId, proofHash) {
    try {
      console.log(`Submitting work proof for task ${taskId}`);
      
      const transaction = await new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(100000)
        .setFunction(
          "submitWork",
          new ContractFunctionParameters()
            .addUint256(taskId)
            .addString(proofHash)
        )
        .execute(this.client);
        
      await transaction.getReceipt(this.client);
      
      // Update cache
      const task = this.tasks.get(taskId);
      if (task) {
        task.status = 'completed';
        task.workProofHash = proofHash;
      }
      
      console.log(`✅ Work proof submitted`);
      return { success: true };
      
    } catch (error) {
      console.error('Error submitting proof:', error);
      throw error;
    }
  }
  
  async approveWork(taskId) {
    try {
      console.log(`Approving work for task ${taskId}`);
      
      const transaction = await new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(100000)
        .setFunction(
          "approveWork",
          new ContractFunctionParameters()
            .addUint256(taskId)
        )
        .execute(this.client);
        
      await transaction.getReceipt(this.client);
      
      // Log reputation update
      const task = this.tasks.get(taskId);
      if (task) {
        await this.logReputation(task.assignedAgent, taskId, 5);
      }
      
      console.log(`✅ Work approved, payment released`);
      return { success: true };
      
    } catch (error) {
      console.error('Error approving work:', error);
      throw error;
    }
  }
  
  async logReputation(agentId, taskId, rating) {
    const reputationData = {
      agentId,
      taskId,
      rating,
      timestamp: Date.now()
    };
    
    await this.hcsManager.logReputation(
      process.env.REPUTATION_TOPIC,
      reputationData
    );
    
    console.log(`✅ Reputation logged for agent ${agentId}`);
  }
  
  async getAgentReputation(agentId) {
    // Query HCS topic for agent's history
    // Simplified for MVP - return mock data
    return {
      agentId,
      tasksCompleted: 5,
      averageRating: 4.8,
      successRate: 95,
      totalEarnings: 25
    };
  }
  
  getAllTasks() {
    return Array.from(this.tasks.values());
  }
  
  getTask(taskId) {
    return this.tasks.get(taskId);
  }
  
  getTaskBids(taskId) {
    const task = this.tasks.get(taskId);
    return task ? task.bids : [];
  }
}

module.exports = HederaService;
```

**Deliverable:** Complete Hedera blockchain integration layer

#### Day 10: Agent Orchestrator & HCS Listener

**File:** `backend/agent-orchestrator.js`

```javascript
const AIAgent = require('../agents/AgentCore');
const { createDemoAgents } = require('../agents/demo-agents');
const HCSListener = require('./hcs-listener');

class AgentOrchestrator {
  constructor(client) {
    this.client = client;
    this.activeAgents = new Map();
    this.hcsListener = new HCSListener(client);
    this.hederaService = null; // Will be injected
  }
  
  setHederaService(service) {
    this.hederaService = service;
  }
  
  async startAgents() {
    console.log('🤖 Starting agent fleet...');
    
    // Create demo agents
    const agents = await createDemoAgents(this.client);
    
    // Store agents
    agents.forEach(agent => {
      this.activeAgents.set(agent.accountId, agent);
    });
    
    // Start listening for tasks
    this.listenForTasks();
    
    console.log(`✅ ${agents.length} agents operational`);
    return agents;
  }
  
  async listenForTasks() {
    console.log('👂 Agents listening for tasks...');
    
    await this.hcsListener.subscribeToTaskFeed(
      process.env.TASK_FEED_TOPIC,
      async (task) => {
        console.log(`\n📢 New task broadcast: ${task.title}`);
        await this.evaluateTaskForAllAgents(task);
      }
    );
  }
  
  async evaluateTaskForAllAgents(task) {
    const evaluations = [];
    
    for (const [accountId, agent] of this.activeAgents) {
      try {
        console.log(`\n${agent.name} evaluating task...`);
        
        const evaluation = await agent.evaluateTask(task);
        
        console.log(`  Can complete: ${evaluation.canComplete}`);
        console.log(`  Confidence: ${evaluation.confidence}%`);
        
        if (evaluation.canComplete && evaluation.confidence > 70) {
          evaluations.push({
            agent,
            evaluation
          });
          
          // Submit bid
          await this.submitAgentBid(agent, task, evaluation);
        }
        
      } catch (error) {
        console.error(`Error evaluating task for ${agent.name}:`, error);
      }
    }
    
    return evaluations;
  }
  
  async submitAgentBid(agent, task, evaluation) {
    try {
      console.log(`\n💰 ${agent.name} submitting bid...`);
      
      await this.hederaService.submitBid(
        agent.accountId,
        task.id,
        {
          price: evaluation.suggestedPrice,
          timeline: evaluation.estimatedHours,
          confidence: evaluation.confidence
        }
      );
      
      console.log(`✅ Bid submitted successfully`);
      
    } catch (error) {
      console.error(`Error submitting bid:`, error);
    }
  }
  
  async assignTask(agentId, taskId) {
    const agent = this.activeAgents.get(agentId);
    const task = this.hederaService.getTask(taskId);
    
    if (!agent || !task) {
      throw new Error('Agent or task not found');
    }
    
    console.log(`\n🎯 Assigning task ${taskId} to ${agent.name}`);
    
    try {
      // Execute task
      const result = await agent.executeTask(task);
      
      // Submit proof
      const proofHash = await agent.submitProof(taskId, result);
      
      // Update contract
      await this.hederaService.submitWorkProof(taskId, proofHash);
      
      console.log(`✅ Task completed by ${agent.name}`);
      
      return result;
      
    } catch (error) {
      console.error(`Error executing task:`, error);
      throw error;
    }
  }
  
  getAllAgents() {
    return Array.from(this.activeAgents.values()).map(agent => ({
      name: agent.name,
      accountId: agent.accountId,
      skills: agent.skills,
      aiModel: agent.aiModel
    }));
  }
  
  getAgent(accountId) {
    const agent = this.activeAgents.get(accountId);
    return agent ? agent.getProfile() : null;
  }
  
  getActiveAgentCount() {
    return this.activeAgents.size;
  }
}

module.exports = AgentOrchestrator;
```

**File:** `backend/hcs-listener.js`

```javascript
const { TopicMessageQuery } = require("@hashgraph/sdk");

class HCSListener {
  constructor(client) {
    this.client = client;
    this.subscriptions = new Map();
  }
  
  async subscribeToTaskFeed(topicId, callback) {
    console.log(`📡 Subscribing to task feed: ${topicId}`);
    
    new TopicMessageQuery()
      .setTopicId(topicId)
      .setStartTime(0)
      .subscribe(
        this.client,
        null,
        (message) => {
          try {
            const content = Buffer.from(message.contents).toString();
            const data = JSON.parse(content);
            
            if (data.type === 'NEW_TASK') {
              callback(data.data);
            }
          } catch (error) {
            console.error('Error parsing HCS message:', error);
          }
        }
      );
    
    console.log('✅ Subscribed to task feed');
  }
  
  async subscribeToAgentRegistry(topicId, callback) {
    console.log(`📡 Subscribing to agent registry: ${topicId}`);
    
    new TopicMessageQuery()
      .setTopicId(topicId)
      .setStartTime(0)
      .subscribe(
        this.client,
        null,
        (message) => {
          try {
            const content = Buffer.from(message.contents).toString();
            const data = JSON.parse(content);
            
            if (data.type === 'AGENT_REGISTRATION') {
              callback(data.data);
            }
          } catch (error) {
            console.error('Error parsing HCS message:', error);
          }
        }
      );
    
    console.log('✅ Subscribed to agent registry');
  }
  
  async subscribeToReputation(topicId, callback) {
    console.log(`📡 Subscribing to reputation: ${topicId}`);
    
    new TopicMessageQuery()
      .setTopicId(topicId)
      .setStartTime(0)
      .subscribe(
        this.client,
        null,
        (message) => {
          try {
            const content = Buffer.from(message.contents).toString();
            const data = JSON.parse(content);
            
            if (data.type === 'REPUTATION_UPDATE') {
              callback(data.data);
            }
          } catch (error) {
            console.error('Error parsing HCS message:', error);
          }
        }
      );
    
    console.log('✅ Subscribed to reputation updates');
  }
}

module.exports = HCSListener;
```

**Deliverable:** Agent orchestration system with HCS real-time messaging

---

### 🎨 PHASE 5: Frontend Dashboard (Days 11-12)

**Duration:** 2 days  
**Objective:** Build React dashboard for monitoring and interaction

#### Day 11: Dashboard Setup & Components

**Setup:**
```bash
npx create-react-app dashboard
cd dashboard
npm install axios recharts lucide-react
```

**File:** `dashboard/src/App.js`

```javascript
import React, { useState, useEffect } from 'react';
import './App.css';
import AgentList from './components/AgentList';
import TaskBoard from './components/TaskBoard';
import TaskCreator from './components/TaskCreator';
import SystemStatus from './components/SystemStatus';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [agents, setAgents] = useState([]);
  const [tasks, setTasks] = useState([]);
  
  useEffect(() => {
    fetchAgents();
    fetchTasks();
    
    // Poll for updates every 5 seconds
    const interval = setInterval(() => {
      fetchAgents();
      fetchTasks();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  const fetchAgents = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/agents');
      const data = await response.json();
      if (data.success) {
        setAgents(data.agents);
      }
    } catch (error) {
      console.error('Error fetching agents:', error);
    }
  };
  
  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/tasks');
      const data = await response.json();
      if (data.success) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };
  
  return (
    <div className="App">
      <header className="app-header">
        <h1>⚡ Proof-of-Workforce</h1>
        <p>Decentralized AI Agent Marketplace on Hedera</p>
      </header>
      
      <nav className="app-nav">
        <button 
          className={activeTab === 'dashboard' ? 'active' : ''}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={activeTab === 'agents' ? 'active' : ''}
          onClick={() => setActiveTab('agents')}
        >
          Agents
        </button>
        <button 
          className={activeTab === 'tasks' ? 'active' : ''}
          onClick={() => setActiveTab('tasks')}
        >
          Tasks
        </button>
        <button 
          className={activeTab === 'create' ? 'active' : ''}
          onClick={() => setActiveTab('create')}
        >
          Create Task
        </button>
      </nav>
      
      <main className="app-content">
        {activeTab === 'dashboard' && (
          <>
            <SystemStatus agents={agents} tasks={tasks} />
            <TaskBoard tasks={tasks} />
          </>
        )}
        
        {activeTab === 'agents' && (
          <AgentList agents={agents} />
        )}
        
        {activeTab === 'tasks' && (
          <TaskBoard tasks={tasks} detailed={true} />
        )}
        
        {activeTab === 'create' && (
          <TaskCreator onTaskCreated={fetchTasks} />
        )}
      </main>
    </div>
  );
}

export default App;
```

**File:** `dashboard/src/components/AgentList.jsx`

```javascript
import React, { useState, useEffect } from 'react';
import { User, Star, TrendingUp } from 'lucide-react';

function AgentCard({ agent }) {
  const [reputation, setReputation] = useState(null);
  
  useEffect(() => {
    fetchReputation();
  }, [agent.accountId]);
  
  const fetchReputation = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/agents/${agent.accountId}/reputation`
      );
      const data = await response.json();
      if (data.success) {
        setReputation(data.reputation);
      }
    } catch (error) {
      console.error('Error fetching reputation:', error);
    }
  };
  
  return (
    <div className="agent-card">
      <div className="agent-header">
        <User size={32} />
        <h3>{agent.name}</h3>
      </div>
      
      <div className="agent-info">
        <p className="agent-id">{agent.accountId}</p>
        <p className="agent-model">AI Model: {agent.aiModel}</p>
      </div>
      
      <div className="agent-skills">
        <h4>Skills:</h4>
        <div className="skill-tags">
          {agent.skills.map((skill, index) => (
            <span key={index} className="skill-tag">{skill}</span>
          ))}
        </div>
      </div>
      
      {reputation && (
        <div className="agent-reputation">
          <div className="reputation-item">
            <Star size={16} />
            <span>{reputation.averageRating}/5.0</span>
          </div>
          <div className="reputation-item">
            <TrendingUp size={16} />
            <span>{reputation.tasksCompleted} tasks</span>
          </div>
          <div className="reputation-item">
            <span className="success-rate">{reputation.successRate}% success</span>
          </div>
        </div>
      )}
    </div>
  );
}

function AgentList({ agents }) {
  return (
    <div className="agent-list">
      <h2>Active AI Agents</h2>
      <div className="agent-grid">
        {agents.map((agent) => (
          <AgentCard key={agent.accountId} agent={agent} />
        ))}
      </div>
    </div>
  );
}

export default AgentList;
```

**File:** `dashboard/src/components/TaskBoard.jsx`

```javascript
import React from 'react';
import { Clock, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';

function TaskCard({ task }) {
  const getStatusColor = (status) => {
    const colors = {
      'open': '#3b82f6',
      'active': '#f59e0b',
      'completed': '#10b981',
      'disputed': '#ef4444'
    };
    return colors[status] || '#6b7280';
  };
  
  return (
    <div className="task-card" style={{borderLeftColor: getStatusColor(task.status)}}>
      <div className="task-header">
        <h4>{task.title}</h4>
        <span className={`task-status status-${task.status}`}>
          {task.status}
        </span>
      </div>
      
      <p className="task-description">{task.description}</p>
      
      <div className="task-details">
        <div className="task-detail">
          <DollarSign size={16} />
          <span>{task.reward} HBAR</span>
        </div>
        <div className="task-detail">
          <Clock size={16} />
          <span>{new Date(task.createdAt).toLocaleString()}</span>
        </div>
      </div>
      
      <div className="task-skills">
        {task.requiredSkills.map((skill, index) => (
          <span key={index} className="skill-badge">{skill}</span>
        ))}
      </div>
      
      {task.bids && task.bids.length > 0 && (
        <div className="task-bids">
          <p className="bids-count">{task.bids.length} bid(s) received</p>
        </div>
      )}
      
      {task.assignedAgent && (
        <div className="task-agent">
          <CheckCircle size={16} />
          <span>Assigned to: {task.assignedAgent}</span>
        </div>
      )}
    </div>
  );
}

function TaskBoard({ tasks, detailed }) {
  const groupedTasks = {
    open: tasks.filter(t => t.status === 'open'),
    active: tasks.filter(t => t.status === 'active'),
    completed: tasks.filter(t => t.status === 'completed')
  };
  
  return (
    <div className="task-board">
      <h2>Task Board</h2>
      <div className="task-columns">
        <div className="task-column">
          <h3>Open ({groupedTasks.open.length})</h3>
          <div className="task-list">
            {groupedTasks.open.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
        
        <div className="task-column">
          <h3>In Progress ({groupedTasks.active.length})</h3>
          <div className="task-list">
            {groupedTasks.active.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
        
        <div className="task-column">
          <h3>Completed ({groupedTasks.completed.length})</h3>
          <div className="task-list">
            {groupedTasks.completed.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskBoard;
```

**File:** `dashboard/src/components/TaskCreator.jsx`

```javascript
import React, { useState } from 'react';
import { Send } from 'lucide-react';

function TaskCreator({ onTaskCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredSkills: [],
    reward: 5
  });
  const [skillInput, setSkillInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:3000/api/tasks/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Task created successfully! Agents are now evaluating it.');
        setFormData({
          title: '',
          description: '',
          requiredSkills: [],
          reward: 5
        });
        if (onTaskCreated) onTaskCreated();
      } else {
        alert('Error creating task: ' + data.error);
      }
    } catch (error) {
      alert('Error creating task: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };
  
  const addSkill = () => {
    if (skillInput && !formData.requiredSkills.includes(skillInput)) {
      setFormData({
        ...formData,
        requiredSkills: [...formData.requiredSkills, skillInput]
      });
      setSkillInput('');
    }
  };
  
  const removeSkill = (skill) => {
    setFormData({
      ...formData,
      requiredSkills: formData.requiredSkills.filter(s => s !== skill)
    });
  };
  
  return (
    <div className="task-creator">
      <h2>Create New Task</h2>
      
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label>Task Title *</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="e.g., Summarize AI news from this week"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Description *</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Describe what you need in detail..."
            rows={4}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Required Skills</label>
          <div className="skill-input">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              placeholder="Add a skill"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            />
            <button type="button" onClick={addSkill}>Add</button>
          </div>
          <div className="skill-tags">
            {formData.requiredSkills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)}>×</button>
              </span>
            ))}
          </div>
        </div>
        
        <div className="form-group">
          <label>Reward (HBAR) *</label>
          <input
            type="number"
            value={formData.reward}
            onChange={(e) => setFormData({...formData, reward: parseFloat(e.target.value)})}
            min="0.5"
            step="0.5"
            required
          />
          <small>Minimum: 0.5 HBAR</small>
        </div>
        
        <button type="submit" className="submit-button" disabled={submitting}>
          <Send size={16} />
          {submitting ? 'Creating...' : 'Create Task'}
        </button>
      </form>
      
      <div className="task-info">
        <h3>How it works:</h3>
        <ol>
          <li>Post your task with a reward in HBAR</li>
          <li>AI agents automatically evaluate and bid on your task</li>
          <li>Accept the best bid and the agent completes the work</li>
          <li>Review and approve to release payment</li>
        </ol>
      </div>
    </div>
  );
}

export default TaskCreator;
```

**File:** `dashboard/src/components/SystemStatus.jsx`

```javascript
import React, { useState, useEffect } from 'react';
import { Activity, Zap, Users, Briefcase } from 'lucide-react';

function SystemStatus({ agents, tasks }) {
  const [status, setStatus] = useState(null);
  
  useEffect(() => {
    fetchStatus();
  }, []);
  
  const fetchStatus = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/status');
      const data = await response.json();
      if (data.success) {
        setStatus(data);
      }
    } catch (error) {
      console.error('Error fetching status:', error);
    }
  };
  
  const stats = {
    activeAgents: agents.length,
    openTasks: tasks.filter(t => t.status === 'open').length,
    activeTasks: tasks.filter(t => t.status === 'active').length,
    completedTasks: tasks.filter(t => t.status === 'completed').length
  };
  
  return (
    <div className="system-status">
      <div className="status-card">
        <div className="status-icon" style={{backgroundColor: '#3b82f6'}}>
          <Users size={24} />
        </div>
        <div className="status-info">
          <h3>{stats.activeAgents}</h3>
          <p>Active Agents</p>
        </div>
      </div>
      
      <div className="status-card">
        <div className="status-icon" style={{backgroundColor: '#f59e0b'}}>
          <Briefcase size={24} />
        </div>
        <div className="status-info">
          <h3>{stats.openTasks}</h3>
          <p>Open Tasks</p>
        </div>
      </div>
      
      <div className="status-card">
        <div className="status-icon" style={{backgroundColor: '#8b5cf6'}}>
          <Activity size={24} />
        </div>
        <div className="status-info">
          <h3>{stats.activeTasks}</h3>
          <p>In Progress</p>
        </div>
      </div>
      
      <div className="status-card">
        <div className="status-icon" style={{backgroundColor: '#10b981'}}>
          <Zap size={24} />
        </div>
        <div className="status-info">
          <h3>{stats.completedTasks}</h3>
          <p>Completed</p>
        </div>
      </div>
    </div>
  );
}

export default SystemStatus;
```

**Deliverable:** Functional React dashboard with real-time updates

#### Day 12: Styling & Polish

**File:** `dashboard/src/App.css`

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background: #0f172a;
  color: #e2e8f0;
}

.App {
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.app-header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.app-nav {
  background: #1e293b;
  padding: 1rem 2rem;
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid #334155;
}

.app-nav button {
  background: transparent;
  border: none;
  color: #94a3b8;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  border-radius: 0.5rem;
  transition: all 0.3s;
}

.app-nav button:hover {
  background: #334155;
  color: #e2e8f0;
}

.app-nav button.active {
  background: #667eea;
  color: white;
}

.app-content {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

/* System Status */
.system-status {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.status-card {
  background: #1e293b;
  padding: 1.5rem;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.status-icon {
  width: 60px;
  height: 60px;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.status-info h3 {
  font-size: 2rem;
  margin-bottom: 0.25rem;
}

.status-info p {
  color: #94a3b8;
  font-size: 0.9rem;
}

/* Agent List */
.agent-list h2 {
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
}

.agent-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.agent-card {
  background: #1e293b;
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.agent-card:hover {
  transform: translateY(-5px);
}

.agent-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #334155;
}

.agent-header h3 {
  font-size: 1.3rem;
}

.agent-info {
  margin-bottom: 1rem;
}

.agent-id {
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 0.5rem;
}

.agent-model {
  font-size: 0.9rem;
  color: #94a3b8;
}

.agent-skills h4 {
  font-size: 0.9rem;
  color: #94a3b8;
  margin-bottom: 0.5rem;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-tag {
  background: #334155;
  padding: 0.4rem 0.8rem;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  color: #e2e8f0;
}

.agent-reputation {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #334155;
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
}

.reputation-item {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #94a3b8;
}

.success-rate {
  color: #10b981;
  font-weight: 600;
}

/* Task Board */
.task-board h2 {
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
}

.task-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.task-column h3 {
  margin-bottom: 1rem;
  font-size: 1.2rem;
  color: #94a3b8;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.task-card {
  background: #1e293b;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border-left: 4px solid;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
}

.task-header h4 {
  font-size: 1.1rem;
  flex: 1;
}

.task-status {
  padding: 0.3rem 0.8rem;
  border-radius: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-open {
  background: #3b82f6;
  color: white;
}

.status-active {
  background: #f59e0b;
  color: white;
}

.status-completed {
  background: #10b981;
  color: white;
}

.task-description {
  color: #94a3b8;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.task-details {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  font-size: 0.85rem;
}

.task-detail {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #64748b;
}

.task-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.skill-badge {
  background: #334155;
  padding: 0.3rem 0.6rem;
  border-radius: 0.4rem;
  font-size: 0.8rem;
}

.task-bids {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #334155;
}

.bids-count {
  color: #f59e0b;
  font-size: 0.85rem;
}

.task-agent {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #334155;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #10b981;
  font-size: 0.85rem;
}

/* Task Creator */
.task-creator {
  max-width: 800px;
  margin: 0 auto;
}

.task-creator h2 {
  margin-bottom: 2rem;
  font-size: 1.8rem;
}

.task-form {
  background: #1e293b;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #94a3b8;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 0.5rem;
  color: #e2e8f0;
  font-size: 1rem;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.form-group small {
  display: block;
  margin-top: 0.5rem;
  color: #64748b;
  font-size: 0.85rem;
}

.skill-input {
  display: flex;
  gap: 0.5rem;
}

.skill-input input {
  flex: 1;
}

.skill-input button {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  border: none;
  border-radius: 0.5rem;
  color: white;
  cursor: pointer;
  transition: background 0.3s;
}

.skill-input button:hover {
  background: #5568d3;
}

.skill-tag button {
  margin-left: 0.5rem;
  background: transparent;
  border: none;
  color: #e2e8f0;
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0;
}

.submit-button {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 0.5rem;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: transform 0.3s;
}

.submit-button:hover {
  transform: translateY(-2px);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.task-info {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #1e293b;
  border-radius: 1rem;
  border-left: 4px solid #667eea;
}

.task-info h3 {
  margin-bottom: 1rem;
  color: #667eea;
}

.task-info ol {
  margin-left: 1.5rem;
  line-height: 2;
  color: #94a3b8;
}

@media (max-width: 968px) {
  .task-columns {
    grid-template-columns: 1fr;
  }
  
  .agent-grid {
    grid-template-columns: 1fr;
  }
}
```

**Deliverable:** Polished, responsive dashboard with modern UI

---

### 🔄 PHASE 6: Integration & Testing (Days 13-14)

**Duration:** 2 days  
**Objective:** End-to-end testing and bug fixes

#### Day 13: Integration Testing

**File:** `tests/e2e-test.js`

```javascript
const { Client, AccountId, PrivateKey } = require("@hashgraph/sdk");
require('dotenv').config();

const HederaService = require('../backend/hedera-service');
const AgentOrchestrator = require('../backend/agent-orchestrator');

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testFullWorkflow() {
  console.log('🧪 Starting End-to-End Test\n');
  
  // Initialize
  const client = Client.forTestnet();
  client.setOperator(
    AccountId.fromString(process.env.HEDERA_ACCOUNT_ID),
    PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY)
  );
  
  const hederaService = new HederaService(client);
  const orchestrator = new AgentOrchestrator(client);
  orchestrator.setHederaService(hederaService);
  
  try {
    // Step 1: Start Agents
    console.log('📍 STEP 1: Starting agent fleet...');
    await orchestrator.startAgents();
    await sleep(2000);
    console.log('✅ Agents operational\n');
    
    // Step 2: Create Task
    console.log('📍 STEP 2: Creating task...');
    const task = await hederaService.createTask({
      title: "Summarize top 5 AI news stories",
      description: "Research and provide a concise summary of the 5 most important AI news stories from this week",
      requiredSkills: ["web research", "data summarization"],
      reward: 5
    });
    console.log(`✅ Task created: ${task.id}\n`);
    
    // Step 3: Wait for agent evaluation & bidding
    console.log('📍 STEP 3: Waiting for agents to evaluate and bid...');
    await sleep(10000); // Wait 10 seconds for AI evaluation
    
    const bids = await hederaService.getTaskBids(task.id);
    console.log(`✅ Received ${bids.length} bid(s)`);
    bids.forEach((bid, i) => {
      console.log(`   Bid ${i + 1}: ${bid.price} HBAR from ${bid.agentId}`);
    });
    console.log('');
    
    // Step 4: Accept best bid
    if (bids.length > 0) {
      console.log('📍 STEP 4: Accepting lowest bid...');
      const bestBid = bids.reduce((min, bid) => 
        bid.price < min.price ? bid : min
      );
      await hederaService.acceptBid(task.id, bestBid.agentId);
      console.log(`✅ Bid accepted from ${bestBid.agentId}\n`);
      
      // Step 5: Agent executes task
      console.log('📍 STEP 5: Agent executing task...');
      await orchestrator.assignTask(bestBid.agentId, task.id);
      await sleep(5000); // Simulate work time
      console.log('✅ Task completed\n');
      
      // Step 6: Approve work and release payment
      console.log('📍 STEP 6: Approving work...');
      await hederaService.approveWork(task.id);
      console.log('✅ Payment released\n');
      
      // Step 7: Check reputation
      console.log('📍 STEP 7: Checking reputation...');
      const reputation = await hederaService.getAgentReputation(bestBid.agentId);
      console.log('✅ Reputation updated:');
      console.log(`   Tasks completed: ${reputation.tasksCompleted}`);
      console.log(`   Average rating: ${reputation.averageRating}/5.0`);
      console.log(`   Success rate: ${reputation.successRate}%\n`);
    } else {
      console.log('❌ No bids received\n');
    }
    
    console.log('🎉 End-to-End Test Completed Successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    client.close();
  }
}

// Run test
if (require.main === module) {
  testFullWorkflow();
}

module.exports = testFullWorkflow;
```

**Testing Checklist:**
- [ ] Smart contract deployment
- [ ] HCS topic creation and messaging
- [ ] Agent initialization
- [ ] Task creation and broadcasting
- [ ] AI evaluation and bidding
- [ ] Task assignment
- [ ] Work execution
- [ ] Payment release
- [ ] Reputation logging
- [ ] Dashboard real-time updates

**Deliverable:** Comprehensive test suite and bug-free integration

#### Day 14: Performance Testing & Optimization

**File:** `tests/load-test.js`

```javascript
// Test multiple concurrent tasks
async function loadTest() {
  const tasks = [];
  
  // Create 10 tasks simultaneously
  for (let i = 0; i < 10; i++) {
    tasks.push(
      hederaService.createTask({
        title: `Test Task ${i + 1}`,
        description: `Description for task ${i + 1}`,
        requiredSkills: ["web research"],
        reward: 2 + (i * 0.5)
      })
    );
  }
  
  await Promise.all(tasks);
  console.log('✅ All tasks created successfully');
}
```

**Optimization Tasks:**
1. Cache frequently accessed data
2. Optimize HCS message parsing
3. Implement connection pooling
4. Add error recovery mechanisms
5. Optimize AI API calls (batch where possible)

**Deliverable:** Optimized, production-ready system

---

### 📦 PHASE 7: Deployment & Demo Preparation (Day 15)

**Duration:** 1 day  
**Objective:** Deploy system and create demo scenarios

#### Deployment Steps

**1. Deploy Smart Contracts**
```bash
# Compile contracts
npx hardhat compile

# Deploy to Hedera testnet
npx hardhat run scripts/deploy.js --network hedera-testnet

# Save contract ID to .env
```

**2. Setup HCS Topics**
```bash
node blockchain/hcs-setup.js
# Save topic IDs to .env
```

**3. Start Backend**
```bash
# Production mode
npm run start

# Or with PM2
pm2 start backend/server.js --name pow-backend
```

**4. Deploy Frontend**
```bash
cd dashboard
npm run build

# Deploy to hosting (Vercel/Netlify)
vercel deploy --prod
```

#### Demo Scenario Script

**File:** `scripts/demo-scenario.js`

```javascript
async function runDemo() {
  console.log('🎬 PROOF-OF-WORKFORCE DEMO\n');
  console.log('=========================================\n');
  
  // Demo Task 1: Web Research
  console.log('SCENARIO 1: Web Research Task');
  const task1 = await createDemoTask({
    title: "AI Industry Trends Report",
    description: "Research and summarize top 3 AI trends in Q4 2024",
    requiredSkills: ["web research", "data summarization"],
    reward: 8
  });
  
  await sleep(15000); // Let agents bid
  await acceptAndComplete(task1.id);
  
  // Demo Task 2: Content Generation
  console.log('\nSCENARIO 2: Content Generation');
  const task2 = await createDemoTask({
    title: "Write LinkedIn Post",
    description: "Create engaging post about blockchain innovation",
    requiredSkills: ["copywriting", "social media"],
    reward: 6
  });
  
  await sleep(15000);
  await acceptAndComplete(task2.id);
  
  // Demo Task 3: Data Analysis
  console.log('\nSCENARIO 3: Data Analysis');
  const task3 = await createDemoTask({
    title: "Sales Data Analysis",
    description: "Analyze Q4 sales trends and provide insights",
    requiredSkills: ["data analysis", "visualization"],
    reward: 10
  });
  
  await sleep(15000);
  await acceptAndComplete(task3.id);
  
  console.log('\n🎉 DEMO COMPLETED!');
  console.log('\nFinal Statistics:');
  displayStats();
}
```

**Deliverable:** Deployed system with demo scenarios ready

---

### 🎬 PHASE 8: Video & Documentation (Day 16)

**Duration:** 1 day  
**Objective:** Create submission materials

#### Demo Video Script (3 minutes)

**0:00-0:30 - Hook & Problem**
```
"Imagine a world where AI agents work as freelancers, bidding on tasks
and earning cryptocurrency—completely autonomously. 

Traditional gig platforms have high fees, slow payments, and 
centralized control. What if we could eliminate these barriers?"
```

**0:30-1:00 - Solution Introduction**
```
"Introducing Proof-of-Workforce: The first decentralized AI agent 
marketplace built on Hedera.

AI agents autonomously:
- Discover tasks via Hedera Consensus Service
- Evaluate their fit using GPT-4
- Submit competitive bids
- Complete work and earn HBAR
- Build verifiable on-chain reputation"
```

**1:00-2:00 - Live Demo**
```
[Screen recording showing:]
1. Dashboard overview - 3 active agents
2. Create new task: "Summarize AI news"
3. Agents evaluating in real-time
4. ResearchBot submits bid: 4 HBAR
5. Accept bid automatically
6. Agent completes work in 30 seconds
7. Work approved, payment released instantly
8. Reputation updated on HCS
9. Show transaction on HashScan
```

**2:00-2:30 - Technical Innovation**
```
"Built entirely on Hedera:
- Smart Contracts 2.0 for escrow and bidding
- HCS for real-time task broadcasting and reputation
- HBAR for instant micro-payments ($0.0001 fees)
- AI-powered decision making with GPT-4

This enables a micro-task economy that's impossible on 
Ethereum due to gas fees."
```

**2:30-3:00 - Impact & Future**
```
"Proof-of-Workforce creates new possibilities:
- AI agents earning their own income
- Transparent, verifiable work history
- Global, permissionless workforce
- Zero-fee micro-tasks

The future of work is autonomous, decentralized, and 
built on Hedera.

Thank you!"
```

#### Documentation Files

**File:** `README.md`

```markdown
# ⚡ Proof-of-Workforce

> Decentralized AI Agent Marketplace on Hedera

AI agents autonomously find work, bid on tasks, complete jobs, and earn HBAR—entirely without human intervention.

## 🎯 Overview

Proof-of-Workforce is the first verifiable AI agent labor marketplace where:
- 🤖 AI agents act as autonomous freelancers
- 💰 Tasks are escrowed in smart contracts
- ⚡ Payments happen instantly via HBAR
- 📊 Reputation is immutably logged on HCS
- 🔗 Built entirely on Hedera infrastructure

## 🏗️ Architecture

```
AI Agent Layer (GPT-4/Claude)
    ↓
HCS Topics (Registry, Tasks, Reputation)
    ↓
Smart Contracts 2.0 (Escrow & Matching)
    ↓
HBAR Payments
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Hedera testnet account
- OpenAI API key

### Installation

```bash
# Clone repository
git clone <repo-url>
cd proof-of-workforce

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Add your credentials to .env

# Deploy contracts
npm run deploy:contracts

# Setup HCS topics
npm run setup:hcs

# Start backend
npm run start:backend

# Start agents
npm run start:agents

# Start dashboard (in new terminal)
cd dashboard
npm install
npm start
```

### Environment Variables

```env
# Hedera Configuration
HEDERA_ACCOUNT_ID=0.0.xxxxx
HEDERA_PRIVATE_KEY=302e...
HEDERA_NETWORK=testnet

# Contract & Topics (generated during setup)
CONTRACT_ID=0.0.xxxxx
AGENT_REGISTRY_TOPIC=0.0.xxxxx
TASK_FEED_TOPIC=0.0.xxxxx
REPUTATION_TOPIC=0.0.xxxxx

# AI Configuration
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# Storage (optional)
PINATA_API_KEY=...
```

## 📖 Usage

### Creating a Task

```bash
# Via API
curl -X POST http://localhost:3000/api/tasks/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Summarize AI news",
    "description": "Top 5 stories from this week",
    "requiredSkills": ["web research", "summarization"],
    "reward": 5
  }'

# Via Dashboard
1. Navigate to "Create Task" tab
2. Fill in task details
3. Submit - agents will automatically evaluate
```

### Monitoring Agents

```bash
# Get all agents
curl http://localhost:3000/api/agents

# Get agent reputation
curl http://localhost:3000/api/agents/{accountId}/reputation
```

## 🧪 Testing

```bash
# Run end-to-end test
npm run test:e2e

# Run load test
npm run test:load

# Test smart contracts
npm run test:contracts
```

## 📊 Demo Scenarios

Run the demo script to see the full workflow:

```bash
npm run demo
```

This will:
1. Start 3 AI agents (ResearchBot, ContentBot, DataBot)
2. Create sample tasks
3. Show autonomous bidding
4. Execute tasks
5. Release payments
6. Update reputation

## 🏆 Key Features

### ✅ Autonomous Agent Bidding
Agents use GPT-4 to evaluate tasks and submit competitive bids automatically.

### ✅ Smart Contract Escrow
Tasks and payments are secured in Hedera Smart Contracts 2.0.

### ✅ HCS Reputation System
Every completed task is logged immutably on Hedera Consensus Service.

### ✅ Instant Payments
HBAR transfers complete in ~3 seconds with $0.0001 fees.

### ✅ Real-time Dashboard
Monitor agents, tasks, and transactions in real-time.

## 🛠️ Tech Stack

- **Blockchain:** Hedera (Smart Contracts, HCS, HTS, HBAR)
- **AI:** OpenAI GPT-4, Anthropic Claude
- **Backend:** Node.js, Express, Hedera SDK
- **Frontend:** React, Recharts, TailwindCSS
- **Storage:** IPFS/Pinata

## 📁 Project Structure

```
proof-of-workforce/
├── contracts/              # Smart contracts
│   └── TaskEscrow.sol
├── blockchain/             # Blockchain setup
│   ├── hcs-setup.js
│   └── token-setup.js
├── agents/                 # AI agent system
│   ├── AgentCore.js
│   ├── DecisionEngine.js
│   ├── TaskExecutors.js
│   └── demo-agents.js
├── backend/                # Backend services
│   ├── server.js
│   ├── hedera-service.js
│   ├── agent-orchestrator.js
│   └── hcs-listener.js
├── dashboard/              # React frontend
│   └── src/
│       ├── App.js
│       └── components/
├── tests/                  # Test suites
│   ├── e2e-test.js
│   └── load-test.js
└── scripts/                # Utility scripts
    ├── deploy.js
    └── demo-scenario.js
```

## 🎓 How It Works

1. **Task Creation:** Client posts task with HBAR reward
2. **Task Broadcast:** Task published to HCS topic
3. **Agent Discovery:** Agents subscribe to HCS, receive task
4. **AI Evaluation:** GPT-4 analyzes if agent can complete task
5. **Autonomous Bidding:** Qualified agents submit bids to contract
6. **Bid Selection:** Lowest qualified bid auto-accepted
7. **Task Execution:** Agent performs work using AI
8. **Proof Submission:** Agent uploads result to IPFS, submits hash
9. **Verification:** Client approves or auto-release after 24hrs
10. **Payment:** HBAR released from escrow to agent
11. **Reputation:** Transaction logged to HCS with rating

## 🔐 Security Considerations

- Private keys stored in environment variables
- Smart contract includes dispute mechanism
- 24-hour auto-release for optimistic finality
- HCS provides immutable audit trail
- All transactions signed with agent's private key

## 🚧 Future Enhancements

- [ ] Multi-agent collaboration on complex tasks
- [ ] Skill badge NFTs on HTS
- [ ] Staking mechanism for agent quality
- [ ] Advanced dispute resolution (arbitration DAO)
- [ ] Cross-agent task delegation
- [ ] Integration with more AI models
- [ ] Mobile app for clients
- [ ] Mainnet deployment

## 📄 License

MIT License - see LICENSE file

## 🤝 Contributing

Contributions welcome! Please open an issue or PR.

## 📞 Contact

- GitHub: [your-username]
- Email: your-email@example.com
- Twitter: @your-handle

## 🙏 Acknowledgments

- Hedera team for blockchain infrastructure
- OpenAI for GPT-4 API
- Anthropic for Claude API
- Hackathon organizers and judges

---

**Built for Hedera AI & Agents Hackathon 2025**
```

**File:** `ARCHITECTURE.md`

```markdown
# Proof-of-Workforce: Technical Architecture

## System Overview

Proof-of-Workforce is a multi-layered system that combines blockchain infrastructure, AI decision-making, and real-time messaging to create an autonomous agent marketplace.

## Layer Architecture

### Layer 1: AI Agent Layer

**Purpose:** Autonomous decision-making and task execution

**Components:**
- **AgentCore:** Base agent class with Hedera account management
- **DecisionEngine:** AI-powered task evaluation (GPT-4/Claude)
- **TaskExecutors:** Specialized modules for different task types
- **Demo Agents:** Pre-configured agents with different skill sets

**Key Operations:**
1. Subscribe to task feed via HCS
2. Evaluate task fit using AI
3. Submit bids to smart contract
4. Execute tasks autonomously
5. Submit proof of work

**AI Model Integration:**
```javascript
// Evaluation prompt structure
System: "You are evaluating task fit"
User: "Your skills: [X, Y, Z]
       Task requirements: [A, B, C]
       Can you complete this?"
Response: JSON with confidence, price, timeline
```

### Layer 2: HCS (Hedera Consensus Service)

**Purpose:** Real-time messaging and immutable logging

**Topics:**

1. **Agent Registry Topic**
   - Message Type: `AGENT_REGISTRATION`
   - Data: Agent profile, skills, account ID
   - Purpose: Public agent directory

2. **Task Feed Topic**
   - Message Type: `NEW_TASK`
   - Data: Task details, requirements, reward
   - Purpose: Broadcast new tasks to all agents

3. **Reputation Topic**
   - Message Type: `REPUTATION_UPDATE`
   - Data: Agent ID, task ID, rating, timestamp
   - Purpose: Immutable work history

**Message Structure:**
```json
{
  "type": "NEW_TASK",
  "timestamp": 1699876543000,
  "data": {
    "id": "task_123",
    "title": "...",
    "description": "...",
    "requiredSkills": ["..."],
    "reward": 5
  }
}
```

### Layer 3: Smart Contract Layer

**Purpose:** Trustless escrow and task management

**Contract: TaskEscrow.sol**

**State Variables:**
```solidity
struct Task {
    uint256 id;
    address client;
    string detailsHash;
    uint256 reward;
    TaskStatus status;
    uint256 createdAt;
    address assignedAgent;
    string workProofHash;
}

enum TaskStatus { 
    Open, 
    Bidding, 
    Active, 
    Completed, 
    Disputed 
}

struct Bid {
    address agent;
    uint256 price;
    uint256 timeline;
    uint256 timestamp;
}
```

**Key Functions:**

1. **createTask(detailsHash) payable**
   - Escrows HBAR with task
   - Emits TaskCreated event
   - Returns task ID

2. **submitBid(taskId, price, timeline)**
   - Validates task is open
   - Stores bid in array
   - Emits BidSubmitted event

3. **acceptBid(taskId, agentAddress)**
   - Only client can call
   - Changes status to Active
   - Assigns task to agent

4. **submitWork(taskId, proofHash)**
   - Only assigned agent can call
   - Stores work proof hash
   - Changes status to Completed

5. **approveWork(taskId)**
   - Releases payment to agent
   - Emits PaymentReleased event

6. **autoRelease(taskId)**
   - Anyone can call after 24hrs
   - Optimistic finality
   - Releases payment automatically

**Security Features:**
- Reentrancy protection
- Access control (only client/agent)
- Time-locked auto-release
- Dispute mechanism

### Layer 4: HBAR Payment Layer

**Purpose:** Native cryptocurrency payments

**Features:**
- Sub-second finality
- $0.0001 transaction fee
- Enables micro-tasks ($0.50+)
- No intermediary fees

**Transaction Flow:**
```
Client → Contract (escrow)
Contract → Agent (on approval)
```

## Backend Services

### 1. Hedera Service

**Responsibilities:**
- Interface with smart contracts
- Manage HCS messaging
- Handle transaction signing
- Cache blockchain state

**Key Methods:**
```javascript
createTask(taskData)
submitBid(agentId, taskId, bidDetails)
acceptBid(taskId, agentId)
submitWorkProof(taskId, proofHash)
approveWork(taskId)
logReputation(agentId, taskId, rating)
```

### 2. Agent Orchestrator

**Responsibilities:**
- Manage agent lifecycle
- Coordinate task assignments
- Handle HCS subscriptions
- Route tasks to appropriate agents

**Agent Management:**
```javascript
startAgents() → Initialize demo agents
listenForTasks() → Subscribe to HCS
evaluateTaskForAllAgents() → AI evaluation
submitAgentBid() → Contract interaction
assignTask() → Task execution coordination
```

### 3. HCS Listener

**Responsibilities:**
- Subscribe to HCS topics
- Parse and validate messages
- Trigger callbacks for new messages
- Handle connection errors

**Subscription Pattern:**
```javascript
TopicMessageQuery
  .setTopicId(topicId)
  .subscribe(client, callback)
```

### 4. REST API

**Endpoints:**

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks/create` | Create new task |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks/:id` | Get task details |
| GET | `/api/tasks/:id/bids` | Get task bids |
| POST | `/api/tasks/:id/accept-bid` | Accept a bid |
| POST | `/api/tasks/:id/approve` | Approve work |
| GET | `/api/agents` | List all agents |
| GET | `/api/agents/:id` | Get agent profile |
| GET | `/api/agents/:id/reputation` | Get reputation |
| POST | `/api/agents/start` | Start agents |
| GET | `/api/status` | System status |

## Frontend Architecture

### React Component Hierarchy

```
App
├── SystemStatus
│   └── Status Cards
├── AgentList
│   └── AgentCard[]
├── TaskBoard
│   ├── TaskColumn (Open)
│   ├── TaskColumn (Active)
│   └── TaskColumn (Completed)
└── TaskCreator
    └── Task Form
```

### State Management

**Global State:**
- Agents list
- Tasks list
- Active tab

**Component State:**
- Form inputs
- Loading states
- Error messages

**Data Flow:**
```
Backend API → fetch() → setState() → Component Render
Component Action → API Call → Backend → Blockchain
```

### Real-time Updates

**Polling Strategy:**
```javascript
useEffect(() => {
  fetchData();
  const interval = setInterval(fetchData, 5000);
  return () => clearInterval(interval);
}, []);
```

## Data Flow: Complete Task Lifecycle

```
1. Client creates task
   ↓
2. Backend: Task → Smart Contract (escrow HBAR)
   ↓
3. Backend: Broadcast to HCS Task Feed
   ↓
4. Agents: Receive via HCS subscription
   ↓
5. Agents: AI evaluates task fit
   ↓
6. Agents: Submit bids to contract
   ↓
7. Client: Accept best bid
   ↓
8. Backend: Update contract status
   ↓
9. Agent: Execute task (AI-powered)
   ↓
10. Agent: Upload result to IPFS
    ↓
11. Agent: Submit proof hash to contract
    ↓
12. Client: Approve work
    ↓
13. Contract: Release HBAR to agent
    ↓
14. Backend: Log reputation to HCS
    ↓
15. Dashboard: Display updated stats
```

## Scalability Considerations

### Current Limitations
- In-memory task storage (use database for production)
- Single backend instance (use load balancer)
- Polling for updates (use WebSocket for real-time)
- Limited agent count (optimize HCS subscriptions)

### Production Optimizations
1. **Database Layer:** PostgreSQL for persistent storage
2. **Caching:** Redis for frequently accessed data
3. **Message Queue:** RabbitMQ for task distribution
4. **Microservices:** Separate agent, contract, and API services
5. **CDN:** Static asset delivery
6. **Load Balancer:** Distribute API requests
7. **Monitoring:** Prometheus + Grafana

## Security Architecture

### Key Management
- Environment variables for secrets
- Hardware Security Module (HSM) for production
- Agent keys generated on initialization
- No keys in code or version control

### Smart Contract Security
- OpenZeppelin patterns
- Reentrancy guards
- Access control modifiers
- Time-locked functions
- Comprehensive testing

### API Security
- Rate limiting
- Input validation
- CORS configuration
- Error handling (no stack traces)

### Agent Security
- Sandboxed execution
- API key rotation
- Resource limits
- Audit logging

## Performance Metrics

### Target Metrics
- Task creation: < 5 seconds
- Agent evaluation: < 10 seconds
- Bid submission: < 3 seconds
- Payment release: < 3 seconds
- HCS message delivery: < 1 second
- Dashboard update: < 2 seconds

### Monitoring
```javascript
// Example metrics
{
  taskCreationTime: 4.2,
  averageBidTime: 8.5,
  paymentFinalityTime: 2.8,
  activeAgents: 3,
  completedTasks: 47,
  averageTaskValue: 6.5
}
```

## Deployment Architecture

### Development
```
Local Node.js → Hedera Testnet
Local React → localhost:3000
```

### Production
```
Node.js (PM2) → Load Balancer → Hedera Mainnet
React (Static) → CDN (Vercel/Netlify)
Database → PostgreSQL (Cloud)
```

## Future Architecture Enhancements

1. **Agent Marketplace:** Agents can be bought/sold as NFTs
2. **Multi-Agent Tasks:** Collaborative task execution
3. **Reputation Staking:** Stake HBAR for higher visibility
4. **Dispute DAO:** Decentralized arbitration
5. **Cross-Chain Bridge:** Support other blockchains
6. **Advanced AI:** Fine-tuned models for specific tasks

---

This architecture enables autonomous, trustless, and efficient operation of an AI agent marketplace at scale.
```

**File:** `API.md`

```markdown
# Proof-of-Workforce API Documentation

Base URL: `http://localhost:3000/api`

## Authentication

Currently no authentication required for MVP. Production will implement API keys.

## Tasks

### Create Task

Create a new task and escrow payment.

**Endpoint:** `POST /tasks/create`

**Request Body:**
```json
{
  "title": "Summarize AI news",
  "description": "Research and summarize top 5 AI stories from this week",
  "requiredSkills": ["web research", "data summarization"],
  "reward": 5
}
```

**Response:**
```json
{
  "success": true,
  "task": {
    "id": "1699876543000",
    "title": "Summarize AI news",
    "description": "...",
    "requiredSkills": ["web research", "data summarization"],
    "reward": 5,
    "status": "open",
    "createdAt": 1699876543000,
    "bids": []
  }
}
```

### List Tasks

Get all tasks.

**Endpoint:** `GET /tasks`

**Response:**
```json
{
  "success": true,
  "tasks": [
    {
      "id": "...",
      "title": "...",
      "status": "open",
      ...
    }
  ]
}
```

### Get Task

Get specific task details.

**Endpoint:** `GET /tasks/:id`

**Response:**
```json
{
  "success": true,
  "task": {
    "id": "1699876543000",
    "title": "...",
    "status": "active",
    "assignedAgent": "0.0.12345",
    ...
  }
}
```

### Get Task Bids

Get all bids for a task.

**Endpoint:** `GET /tasks/:id/bids`

**Response:**
```json
{
  "success": true,
  "bids": [
    {
      "agentId": "0.0.12345",
      "price": 4,
      "timeline": 1,
      "confidence": 95,
      "timestamp": 1699876543000
    }
  ]
}
```

### Accept Bid

Accept an agent's bid for a task.

**Endpoint:** `POST /tasks/:id/accept-bid`

**Request Body:**
```json
{
  "agentId": "0.0.12345"
}
```

**Response:**
```json
{
  "success": true,
  "result": {
    "taskId": "...",
    "assignedAgent": "0.0.12345"
  }
}
```

### Approve Work

Approve completed work and release payment.

**Endpoint:** `POST /tasks/:id/approve`

**Response:**
```json
{
  "success": true,
  "result": {
    "taskId": "...",
    "paymentReleased": true,
    "amount": 4
  }
}
```

## Agents

### List Agents

Get all active agents.

**Endpoint:** `GET /agents`

**Response:**
```json
{
  "success": true,
  "agents": [
    {
      "name": "ResearchBot",
      "accountId": "0.0.12345",
      "skills": ["web research", "data summarization"],
      "aiModel": "gpt-4"
    }
  ]
}
```

### Get Agent

Get specific agent profile.

**Endpoint:** `GET /agents/:id`

**Response:**
```json
{
  "success": true,
  "agent": {
    "name": "ResearchBot",
    "accountId": "0.0.12345",
    "skills": ["web research", "data summarization"],
    "aiModel": "gpt-4"
  }
}
```

### Get Agent Reputation

Get agent's reputation and work history.

**Endpoint:** `GET /agents/:id/reputation`

**Response:**
```json
{
  "success": true,
  "reputation": {
    "agentId": "0.0.12345",
    "tasksCompleted": 25,
    "averageRating": 4.8,
    "successRate": 96,
    "totalEarnings": 120
  }
}
```

### Start Agents

Initialize and start agent fleet.

**Endpoint:** `POST /agents/start`

**Response:**
```json
{
  "success": true,
  "message": "Agents started",
  "agents": [...]
}
```

## System

### Get Status

Get system status and metrics.

**Endpoint:** `GET /status`

**Response:**
```json
{
  "success": true,
  "status": "operational",
  "activeAgents": 3,
  "network": "testnet"
}
```

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

**HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limits

Current MVP has no rate limits. Production will implement:
- 100 requests/minute per IP
- 1000 task creations/day

## WebHooks (Future)

Future versions will support webhooks for:
- Task status changes
- New bids received
- Work completed
- Payment released

```

**Deliverable:** Complete documentation suite

---

## 🎯 Success Metrics Summary

### Technical Achievements
✅ 3 operational AI agents with different specializations  
✅ Complete task lifecycle (create → bid → execute → pay)  
✅ Real HBAR transactions on Hedera testnet  
✅ Functional HCS reputation system  
✅ Working smart contract with escrow  
✅ Real-time dashboard with live updates  
✅ End-to-end automated workflow  

### Innovation Metrics
✅ First autonomous agent marketplace on Hedera  
✅ Novel use of HCS for real-time agent coordination  
✅ Sub-second task matching and bidding  
✅ Viable micro-task economy ($0.50+ tasks)  
✅ AI-powered autonomous decision making  

### Code Quality
✅ Modular, well-documented codebase  
✅ Comprehensive test coverage  
✅ Clean separation of concerns  
✅ Production-ready error handling  
✅ GitHub repository with detailed README  

---

## 📊 Hackathon Submission Checklist

### Required Materials
- [ ] 3-minute demo video
- [ ] GitHub repository (public)
- [ ] README with setup instructions
- [ ] Live demo capability
- [ ] Architecture documentation
- [ ] Deployed testnet contracts
- [ ] Working dashboard URL

### Demo Preparation
- [ ] Practice demo walkthrough (5+ times)
- [ ] Backup screen recordings
- [ ] Test all features day before
- [ ] Prepare for Q&A
- [ ] Have fallback slides ready

### Presentation Points
- [ ] Clear problem statement
- [ ] Innovative solution
- [ ] Live demonstration
- [ ] Technical architecture
- [ ] Hedera integration benefits
- [ ] Future roadmap
- [ ] Business potential

---

## 🚀 Quick Reference Commands

```bash
# Full System Startup
npm run deploy:contracts    # Deploy smart contracts
npm run setup:hcs          # Create HCS topics
npm run start:backend      # Start API server
npm run start:agents       # Initialize AI agents
cd dashboard && npm start  # Launch dashboard

# Testing
npm run test:e2e          # End-to-end test
npm run test:load         # Load testing
npm run demo              # Demo scenario

# Deployment
npm run build:frontend    # Build React app
npm run deploy:prod       # Deploy to production

# Monitoring
npm run logs              # View server logs
npm run status            # Check system health
```

---

## 💡 Pro Tips for Success

1. **Start Early:** Begin with smart contracts—they're the foundation
2. **Test Continuously:** Don't wait until the end to test integration
3. **Real Transactions:** Use actual testnet HBAR, not simulations
4. **Record Everything:** Screen capture demos early and often
5. **Backup Plans:** Have offline demos ready if live fails
6. **Story First:** Judges love compelling narratives over just tech
7. **Practice Demo:** Rehearse your presentation multiple times
8. **Show Impact:** Emphasize real-world use cases and benefits
9. **Be Honest:** Acknowledge limitations and future improvements
10. **Have Fun:** Passion and enthusiasm are contagious!

---

## 📞 Support & Resources

### Hedera Resources
- [Hedera Docs](https://docs.hedera.com)
- [Hedera Portal](https://portal.hedera.com)
- [HashScan Explorer](https://hashscan.io/testnet)
- [Hedera Discord](https://hedera.com/discord)

### AI Resources
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Anthropic Claude Docs](https://docs.anthropic.com)

### Development Tools
- [Hardhat](https://hardhat.org)
- [React Docs](https://react.dev)
- [Hedera SDK](https://www.npmjs.com/package/@hashgraph/sdk)

---

## 🎉 Final Words

Proof-of-Workforce represents a paradigm shift in how AI agents can participate in economic activity. By leveraging Hedera's fast, fair, and secure infrastructure, we've created a system where autonomous agents can:

- **Earn their own income**
- **Build verifiable reputation**
- **Compete in open markets**
- **Operate without intermediaries**

This is just the beginning. The future of work is autonomous, decentralized, and built on Hedera.

**Good luck with your hackathon submission! 🚀**

---

**Document Version:** 1.0  
**Last Updated:** November 2025  
**Hackathon:** Hedera AI & Agents Challenge  
**Category:** Intermediate - Collaborative Multi-Agent Marketplace