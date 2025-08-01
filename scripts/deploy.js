async function main() {
    const TaskToDo = await ethers.getContractFactory("TaskToDo");

    const TaskToDo_ = await TaskToDo.deploy();
    await TaskToDo_.waitForDeployment(); // ✅ Wait for deployment to complete

    console.log("ToDo deployed to:", TaskToDo_.target); // target is the address in ethers.js v6
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
