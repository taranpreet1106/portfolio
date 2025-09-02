function addTask() {
  const dropdown = document.getElementById('taskDropdown');
  const customInput = document.getElementById('customTask');
  const taskList = document.getElementById('taskList');

  let taskValue = customInput.value.trim() || dropdown.value;

  if (!taskValue) {
    alert("Please select or enter a task.");
    return;
  }

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${taskValue}</span>
    <button onclick="removeTask(this)">Delete</button>
  `;

  taskList.appendChild(li);

  // Reset inputs
  dropdown.selectedIndex = 0;
  customInput.value = '';
}

function removeTask(button) {
  button.parentElement.remove();
}
