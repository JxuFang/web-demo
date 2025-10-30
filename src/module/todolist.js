function addTodoFromInput(input, todoList) {
  const text = input?.value?.trim();

  if (!text) {
    input?.focus();
    return;
  }
  const todoItem = createToDoItem()

  todoItem.span.textContent = input.value.trim();
  todoItem.btn.textContent = "删除";

  todoItem.btn.addEventListener("click", () => {
    todoList.removeChild(todoItem.li);
  });

  todoList.appendChild(todoItem.li);

  clearAndFocusInput(input)
}

function createToDoItem() {
  const li = document.createElement("li");
  const span = document.createElement("span");
  const btn = document.createElement("button");

  btn.className = "todo-item-del-btn";
  li.className = "todo-item-li";

  li.append(span, btn)

  return { li, span, btn };
}


function clearAndFocusInput(input) {
  input.value = ""
  input?.focus()
}

export {addTodoFromInput}