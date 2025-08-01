let WALLET_CONNECTED = "";
let contractAddress = "0x096A297E225CCf0f2E93605cAd1d0cF9fb2D45Af";
let contractABI = [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "taskId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "desc",
          "type": "string"
        }
      ],
      "name": "TaskAdded",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "taskId",
          "type": "uint256"
        }
      ],
      "name": "TaskFinished",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "Owner",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_desc",
          "type": "string"
        }
      ],
      "name": "addTask",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getAllTasks",
      "outputs": [
        {
          "components": [
            {
              "internalType": "string",
              "name": "desc",
              "type": "string"
            },
            {
              "internalType": "enum TaskToDo.TaskStatus",
              "name": "status",
              "type": "uint8"
            }
          ],
          "internalType": "struct TaskToDo.Task[]",
          "name": "",
          "type": "tuple[]"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_id",
          "type": "uint256"
        }
      ],
      "name": "getTask",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        },
        {
          "internalType": "enum TaskToDo.TaskStatus",
          "name": "",
          "type": "uint8"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getTaskCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_id",
          "type": "uint256"
        }
      ],
      "name": "markAsFinished",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "tasks",
      "outputs": [
        {
          "internalType": "string",
          "name": "desc",
          "type": "string"
        },
        {
          "internalType": "enum TaskToDo.TaskStatus",
          "name": "status",
          "type": "uint8"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    }
];

const connectMetamask = async () => {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    try {
        await provider.send("eth_requestAccounts", []);
        const signer = provider.getSigner();
        WALLET_CONNECTED = await signer.getAddress();
        const element = document.getElementById("metamasknodification");
        element.innerHTML = "Metamask is Connected: " + WALLET_CONNECTED;
    } catch (error) {
        console.error("Error connecting Metamask:", error);
        alert("Error connecting to Metamask");
    }
}

const getAllTasks = async () => {
    if (WALLET_CONNECTED !== "") {
        const p3 = document.getElementById("p3");
        p3.innerHTML = "Please wait, getting all tasks from the smart contract...";

        try {
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            const signer = provider.getSigner();
            const contractInstance = new ethers.Contract(contractAddress, contractABI, signer);

            const tasks = await contractInstance.getAllTasks();

            console.log(tasks); // Log tasks to the console for debugging
            displayTasks(tasks);
        } catch (error) {
            console.error("Error getting tasks:", error);
            p3.innerHTML = "Failed to load tasks. Please try again later.";
        }
    } else {
        const p3 = document.getElementById("p3");
        p3.innerHTML = "Please connect your Metamask wallet first.";
    }
}

const displayTasks = (tasks) => {
    const taskListContainer = document.getElementById("taskList");
    taskListContainer.innerHTML = ""; // Clear existing task list
    
    if (tasks.length === 0) {
        taskListContainer.innerHTML = "<p>No tasks available.</p>";
    } else {
        tasks.forEach((task, index) => {
            const taskElement = document.createElement("div");
            taskElement.classList.add("task-item");
            taskElement.innerHTML = `
                <p>Task ${index + 1}:</p>
                <p>Description: ${task.desc}</p>
                <p>Status: ${task.status === 0 ? 'Not Finished' : 'Finished'}</p>
                <hr>
            `;
            taskListContainer.appendChild(taskElement);
        });
    }
};
