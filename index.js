require('dotenv').config();
const express = require('express');
const app = express();
const fileupload = require('express-fileupload');
const dns = require('dns');  // Fix IPv6 issues
dns.setDefaultResultOrder('ipv4first');  // Force IPv4 first for stability

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.use(express.json());
const path = require('path');
const ethers = require('ethers');

var port = 3018;

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const ALCHEMY_API_KEY = process.env.ALCHEMY_API_KEY;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

console.log("Using contract address:", CONTRACT_ADDRESS);

const { abi } = require('./artifacts/contracts/TaskToDo.sol/TaskToDo.json');

// Use Alchemy RPC URL
const provider = new ethers.JsonRpcProvider(`https://eth-goerli.g.alchemy.com/v2/${ALCHEMY_API_KEY}`);
provider._maxBatchSize = 10;  // Optional: If you want to limit requests per batch
provider._timeout = 30000; 

const signer = new ethers.Wallet(PRIVATE_KEY, provider);
const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);

console.log("Contract instance ready:", !!contractInstance); // ✅ Check if contract instance is ready

// Wrap the async code inside an async function
async function logSignerAddress() {
    console.log("Signer address:", await signer.getAddress());  // ✅ Log the signer's address
}

logSignerAddress();

// Handle adding a task
app.post('/addTask', async (req, res) => {
    const task = req.body.task;
    console.log("Received task:", task);

    if (!task) {
        return res.status(400).json({ error: 'Task description is required' });
    }

    try {
        console.log('Storing task on blockchain...');
        const tx = await contractInstance.addTask(task);
        console.log("Transaction hash:", tx.hash);
        await tx.wait();
        console.log('Task successfully added to smart contract.');
        res.status(200).json({ message: 'Task added successfully' });
    } catch (err) {
        console.error('Error in /addTask:', err.message, err.stack);
        res.status(500).json({ error: err.message || 'Internal server error' });
    }
});

// Handle changing task status
app.post('/changeStatus', async (req, res) => {
    const id = req.body.id;

    if (!id) {
        return res.status(400).json({ error: 'Task ID is required' });
    }

    try {
        console.log('Changing the task status...');
        const tx = await contractInstance.markAsFinished(id);
        await tx.wait();
        console.log('The task status has been changed in the smart contract.');
        res.status(200).json({ message: 'Task status updated' });
    } catch (err) {
        console.error('Error in /changeStatus:', err.message);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});
