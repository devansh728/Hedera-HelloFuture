// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/// @title TaskEscrow - simple escrow for tasks with bidding
/// @notice Minimal prototype-friendly contract for prototype / demo use. Not audited.
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract TaskEscrow is ReentrancyGuard {
    enum Status { Open, Assigned, Submitted, Approved, Cancelled }

    struct Bid {
        address bidder;
        uint256 amount; // wei
    }

    struct Task {
        address payable client;
        string descriptionHash; // IPFS or plain text pointer
        uint256 budget; // wei
        Status status;
        address payable agent;
        string workHash; // IPFS or pointer to submitted work
        Bid acceptedBid;
    }

    uint256 public nextTaskId;
    mapping(uint256 => Task) public tasks;

    event TaskCreated(uint256 indexed taskId, address indexed client, uint256 budget, string descriptionHash);
    event BidSubmitted(uint256 indexed taskId, address indexed bidder, uint256 amount);
    event BidAccepted(uint256 indexed taskId, address indexed agent, uint256 amount);
    event WorkSubmitted(uint256 indexed taskId, address indexed agent, string workHash);
    event WorkApproved(uint256 indexed taskId, address indexed agent, uint256 paidAmount);
    event TaskCancelled(uint256 indexed taskId);

    constructor() {}

    /// @notice Create a new task and deposit funds into escrow
    function createTask(string calldata descriptionHash) external payable returns (uint256) {
        require(msg.value > 0, "Budget must be > 0");

        uint256 tid = nextTaskId++;
        Task storage t = tasks[tid];
        t.client = payable(msg.sender);
        t.descriptionHash = descriptionHash;
        t.budget = msg.value;
        t.status = Status.Open;

        emit TaskCreated(tid, msg.sender, msg.value, descriptionHash);
        return tid;
    }

    /// @notice Submit a bid for a task. Bids are off-chain discoverable (HCS) but can be recorded on-chain for the winner.
    function submitBid(uint256 taskId, uint256 bidAmount) external {
        Task storage t = tasks[taskId];
        require(t.status == Status.Open, "Task not open");
        require(bidAmount > 0 && bidAmount <= t.budget, "Invalid bid");

        emit BidSubmitted(taskId, msg.sender, bidAmount);
    }

    /// @notice Client accepts a bid and assigns the agent. The actual accepted amount is recorded.
    function acceptBid(uint256 taskId, address agent, uint256 amount) external {
        Task storage t = tasks[taskId];
        require(msg.sender == t.client, "Only client");
        require(t.status == Status.Open, "Not open");
        require(amount > 0 && amount <= t.budget, "Invalid amount");

        t.acceptedBid = Bid({ bidder: agent, amount: amount });
        t.agent = payable(agent);
        t.status = Status.Assigned;

        emit BidAccepted(taskId, agent, amount);
    }

    /// @notice Assigned agent submits proof of work (e.g., IPFS hash)
    function submitWork(uint256 taskId, string calldata workHash) external {
        Task storage t = tasks[taskId];
        require(t.status == Status.Assigned, "Task not assigned");
        require(msg.sender == t.agent, "Only assigned agent");

        t.workHash = workHash;
        t.status = Status.Submitted;

        emit WorkSubmitted(taskId, msg.sender, workHash);
    }

    /// @notice Client approves work and pays the agent from escrow.
    function approveWork(uint256 taskId) external nonReentrant {
        Task storage t = tasks[taskId];
        require(msg.sender == t.client, "Only client");
        require(t.status == Status.Submitted, "Work not submitted");

        uint256 payAmount = t.acceptedBid.amount;
        t.status = Status.Approved;

        // transfer to agent
        (bool ok, ) = t.agent.call{ value: payAmount }("");
        require(ok, "Transfer failed");

        // if budget > payAmount, refund remainder to client
        uint256 remainder = t.budget - payAmount;
        if (remainder > 0) {
            (bool ok2, ) = t.client.call{ value: remainder }("");
            require(ok2, "Refund failed");
        }

        emit WorkApproved(taskId, t.agent, payAmount);
    }

    /// @notice Cancel an open task and refund client
    function cancelTask(uint256 taskId) external nonReentrant {
        Task storage t = tasks[taskId];
        require(msg.sender == t.client, "Only client");
        require(t.status == Status.Open, "Cannot cancel");

        t.status = Status.Cancelled;
        uint256 refund = t.budget;
        t.budget = 0;

        (bool ok, ) = t.client.call{ value: refund }("");
        require(ok, "Refund failed");

        emit TaskCancelled(taskId);
    }

    // helper to get basic task info from off-chain
    function getTask(uint256 taskId) external view returns (
        address client,
        string memory descriptionHash,
        uint256 budget,
        Status status,
        address agent,
        string memory workHash,
        address acceptedBidder,
        uint256 acceptedAmount
    ) {
        Task storage t = tasks[taskId];
        client = t.client;
        descriptionHash = t.descriptionHash;
        budget = t.budget;
        status = t.status;
        agent = t.agent;
        workHash = t.workHash;
        acceptedBidder = t.acceptedBid.bidder;
        acceptedAmount = t.acceptedBid.amount;
    }
}
