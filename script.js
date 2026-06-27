document.addEventListener("DOMContentLoaded", () => {
  // ---- 4️⃣ Theme Toggle ----
  const themeBtn = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;

  themeBtn.addEventListener("click", () => {
    // Using getAttribute and setAttribute
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    htmlElement.setAttribute("data-theme", newTheme);

    // Alternatively using dataset: htmlElement.dataset.theme = newTheme;
    // Alternatively using classList: htmlElement.classList.toggle("dark-mode");
  });

  // ---- 2️⃣ Attributes vs Properties Demonstration ----
  const demoInput = document.getElementById("demo-input");
  const demoBtn = document.getElementById("demo-btn");
  const demoOutput = document.getElementById("demo-output");

  demoBtn.addEventListener("click", () => {
    /*
     * EXPLANATION:
     * input.getAttribute("value") fetches the INITIAL value set in the HTML source code (Attribute).
     * input.value fetches the CURRENT dynamic state of the element in the DOM (Property).
     */
    const attributeVal = demoInput.getAttribute("value");
    const propertyVal = demoInput.value;

    demoOutput.innerHTML = `
            <strong>Attribute (getAttribute):</strong> ${attributeVal} <br>
            <strong>Property (.value):</strong> ${propertyVal}
        `;
  });

  // ---- 1️⃣ & 3️⃣ Task Creation & DOM Manipulation ----
  const taskForm = document.getElementById("task-form");
  const taskTitleInput = document.getElementById("task-title");
  const taskCategorySelect = document.getElementById("task-category");
  const taskList = document.getElementById("task-list");
  const taskCounter = document.getElementById("task-counter");

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Bonus: DocumentFragment for performance
    const fragment = document.createDocumentFragment();

    // createElement()
    const taskDiv = document.createElement("div");
    taskDiv.className = "task-item";

    // Setting Custom Data Attributes
    const taskId = Date.now().toString();
    taskDiv.dataset.id = taskId;
    taskDiv.dataset.status = "pending";
    taskDiv.setAttribute("data-category", taskCategorySelect.value);

    const titleSpan = document.createElement("span");
    titleSpan.className = "task-title";
    // createTextNode()
    const textNode = document.createTextNode(
      `[${taskCategorySelect.value.toUpperCase()}] ${taskTitleInput.value}`,
    );

    // appendChild() and append()
    titleSpan.appendChild(textNode);

    const actionsDiv = document.createElement("div");

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.textContent = "Complete";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    actionsDiv.append(completeBtn, editBtn, deleteBtn);
    taskDiv.append(titleSpan, actionsDiv);

    fragment.appendChild(taskDiv);

    // Add a temporary notification BEFORE the task list using before()
    const notice = document.createElement("small");
    notice.textContent = "New task added!";
    notice.style.color = "green";
    taskList.before(notice);
    setTimeout(() => notice.remove(), 2000);

    taskList.appendChild(fragment);
    updateCounter();
    taskForm.reset();
  });

  // ---- 5️⃣ & 6️⃣ Event Handling & Event Delegation ----
  // Attaching a SINGLE listener to the parent container
  taskList.addEventListener("click", (e) => {
    const taskCard = e.target.closest(".task-item");
    if (!taskCard) return;

    // Delete Task
    if (e.target.classList.contains("delete-btn")) {
      // remove() method
      taskCard.remove();
      updateCounter();
    }

    // Complete Task
    if (e.target.classList.contains("complete-btn")) {
      // Updating dataset
      taskCard.dataset.status = "completed";

      // prepend() method: Add checkmark before the title
      const check = document.createElement("span");
      check.textContent = "✅ ";
      taskCard.prepend(check);

      e.target.remove(); // Remove complete button
    }

    // Edit Task
    if (e.target.classList.contains("edit-btn")) {
      // hasAttribute() check
      if (!taskCard.hasAttribute("data-editing")) {
        taskCard.setAttribute("data-editing", "true");

        const titleSpan = taskCard.querySelector(".task-title");
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = titleSpan.textContent.replace(/^\[.*?\] /, ""); // Strip category for edit

        // replaceWith() method
        titleSpan.replaceWith(editInput);
        e.target.textContent = "Save";
      } else {
        taskCard.removeAttribute("data-editing");

        const editInput = taskCard.querySelector("input[type='text']");
        const newTitleSpan = document.createElement("span");
        newTitleSpan.className = "task-title";
        newTitleSpan.textContent = `[${taskCard.getAttribute("data-category").toUpperCase()}] ${editInput.value}`;

        // replaceWith() method
        editInput.replaceWith(newTitleSpan);
        e.target.textContent = "Edit";

        // after() method: Show "Updated!" temporarily
        const updatedMsg = document.createElement("small");
        updatedMsg.textContent = " Updated!";
        newTitleSpan.after(updatedMsg);
        setTimeout(() => updatedMsg.remove(), 2000);
      }
    }
  });

  function updateCounter() {
    taskCounter.textContent = taskList.children.length;
  }

  // ---- 7️⃣ Event Propagation Demonstration ----
  const grandparent = document.getElementById("grandparent");
  const parent = document.getElementById("parent");
  const child = document.getElementById("child");

  /* * EVENT CAPTURING (3rd argument = true)
   * Triggers from the top of the DOM down to the target.
   */
  grandparent.addEventListener(
    "click",
    () => console.log("Grandparent (Capturing)"),
    true,
  );
  parent.addEventListener(
    "click",
    () => console.log("Parent (Capturing)"),
    true,
  );
  child.addEventListener("click", () => console.log("Child (Capturing)"), true);

  /* * EVENT BUBBLING (3rd argument = false or omitted)
   * Triggers from the target element bubbling up to the top of the DOM.
   */
  grandparent.addEventListener(
    "click",
    () => console.log("Grandparent (Bubbling)"),
    false,
  );
  parent.addEventListener(
    "click",
    () => console.log("Parent (Bubbling)"),
    false,
  );
  child.addEventListener("click", () => console.log("Child (Bubbling)"), false);
});
