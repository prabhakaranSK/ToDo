// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TaskToDo {
    enum TaskStatus { Pending, Finished }

    address public Owner;

    struct Task {
        string desc;
        TaskStatus status;
    }

    Task[] public tasks;

    event TaskAdded(uint taskId, string desc);
    event TaskFinished(uint taskId);

    constructor() {
        Owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == Owner, "Not Owner");
        _;
    }

    function addTask(string memory _desc) public onlyOwner {
        tasks.push(Task(_desc, TaskStatus.Pending));
        emit TaskAdded(tasks.length - 1, _desc);
    }

    function markAsFinished(uint256 _id) public onlyOwner {
        require(_id < tasks.length, "No task has been assigned");
        tasks[_id].status = TaskStatus.Finished;
        emit TaskFinished(_id);
    }

    function getTaskCount() public view returns (uint256) {
        return tasks.length;
    }

    function getAllTasks() public view returns (Task[] memory) {
        return tasks;
    }

    function getTask(uint256 _id) public view returns (string memory, TaskStatus) {
        require(_id < tasks.length, "No task has been assigned");
        return (tasks[_id].desc, tasks[_id].status);
    }
}
