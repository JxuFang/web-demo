import "./style.css";
import { addTodoFromInput } from "./module/todolist.js";

const addButton = document.querySelector("#addItem");
const todoList = document.querySelector("#todoList");
const input = document.querySelector("#todo");

addButton.addEventListener("click", () => addTodoFromInput(input, todoList));
input.addEventListener("keydown", (element) => {
  if (element.key === "Enter") {
    addTodoFromInput(input, todoList)
  }
});
