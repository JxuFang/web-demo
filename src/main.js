import "./style.css"

const addButton = document.querySelector("#addItem")
const todoList = document.querySelector("#todoList")
const inputContent = document.querySelector("#todo")
addButton.addEventListener("click", () => {
  
  if (inputContent.value !== undefined && inputContent.value.trim().length !== 0) {
    const todoItem = document.createElement("div")
    const li = document.createElement("li")
    const deleteButton = document.createElement("button")

    li.textContent = inputContent.value.trim()
    deleteButton.textContent = '删除'
    deleteButton.className = "todo-item"

    deleteButton.addEventListener("click", () => {
      todoList.removeChild(todoItem)
    })

  
    li.appendChild(deleteButton)
    todoItem.appendChild(li)
    todoList.appendChild(todoItem)

    inputContent.value = ''
  }
  
})

