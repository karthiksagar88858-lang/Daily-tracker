function addTask() {
    // 1. Get the input box and its text
    let input = document.getElementById("taskInput");
    let taskText = input.value;

    // 2. Stop if the box is empty
    if (taskText === "") {
        alert("Please write a task first!");
        return;
    }

    // 3. Create a new list item (<li>) and add it to the list (<ul>)
    let li = document.createElement("li");
    li.textContent = taskText;
    document.getElementById("taskList").appendChild(li);

    // 4. Clear the input box
    input.value = "";
}
