function addTask(list) {
      const input = document.getElementById(list + "-input");
      const taskText = input.value.trim();
      if (taskText === "") return;

      const taskDiv = document.createElement("div");
      taskDiv.className = "task";
      taskDiv.draggable = true;
      taskDiv.addEventListener("dragstart", dragStart);
      taskDiv.addEventListener("dragend", dragEnd);

      const check = document.createElement("input");
      check.type = "checkbox";
      check.onclick = () => taskDiv.classList.toggle("completed");

      const span = document.createElement("span");
      span.textContent = taskText;

      const editBtn = document.createElement("button");
      editBtn.innerHTML = "✏";
      editBtn.onclick = () => {
        const newText = prompt("Edit task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
          span.textContent = newText.trim();
        }
      };

      const delBtn = document.createElement("button");
      delBtn.innerHTML = "🗑";
      delBtn.onclick = () => taskDiv.remove();

      taskDiv.appendChild(check);
      taskDiv.appendChild(span);
      taskDiv.appendChild(editBtn);
      taskDiv.appendChild(delBtn);

      document.getElementById(list + "-tasks").appendChild(taskDiv);
      input.value = "";
    }

    function addNewList() {
      const board = document.getElementById("board");
      const listName = prompt("Enter list name:");
      if (!listName) return;

      const listId = listName.toLowerCase().replace(/\s+/g, "-");

      const newList = document.createElement("div");
      newList.className = "list";
      newList.innerHTML = `
        <h3>${listName}</h3>
        <div class="task-input">
          <input type="text" id="${listId}-input" placeholder="Add a task...">
          <button onclick="addTask('${listId}')">+</button>
        </div>
        <div id="${listId}-tasks" class="task-container"></div>
      `;

      const taskContainer = newList.querySelector(".task-container");
      taskContainer.addEventListener("dragover", dragOver);
      taskContainer.addEventListener("drop", drop);

      const addBtn = document.querySelector(".add-list");
      board.insertBefore(newList, addBtn);
    }

    // ====== DRAG AND DROP FUNCTIONS ======
    let draggedTask = null;

    function dragStart() {
      draggedTask = this;
      setTimeout(() => (this.style.display = "none"), 0);
    }

    function dragEnd() {
      setTimeout(() => {
        this.style.display = "flex";
        draggedTask = null;
      }, 0);
    }

    function dragOver(e) {
      e.preventDefault();
    }

    function drop() {
      if (draggedTask) {
        this.appendChild(draggedTask);
      }
    }

    // Enable drag/drop for default lists
    document.querySelectorAll(".task-container").forEach(container => {
      container.addEventListener("dragover", dragOver);
      container.addEventListener("drop", drop);
    });