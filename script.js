const text = document.getElementById("text");
const button = document.getElementById("task-btn");
const form = document.getElementById("list-form");
const ul = document.querySelector("ul");
const li = document.getElementById("task-container");
const trash = document.getElementsByClassName("btn-trash");
const span = document.getElementsByClassName("item-desapear");

button.addEventListener("click", (e) => {
  e.preventDefault();

  if (text.value.trim() === "") {
    alert("Por favor, adicione uma nova tarefa!");
  } else {
    const newTask = document.createElement("li");
    ul.appendChild(newTask);

    const div = document.createElement("div");
    div.classList.add("list-info");
    newTask.appendChild(div);

    const label = document.createElement("label");
    div.appendChild(label);
    label.classList.add("custom-checkbox");

    const check = document.createElement("input");
    check.type = "checkbox";
    label.appendChild(check);
    check.classList.add("checkbox-container");

    const p = document.createElement("p");
    p.innerText = text.value;
    label.appendChild(p);
    p.classList.add("list-task");

    const removeTask = document.createElement("button");
    newTask.appendChild(removeTask);
    removeTask.classList.add("btn-trash");

    const image = document.createElement("img");
    removeTask.appendChild(image);
    image.src = "./assets/icon/trash.svg";

    text.value = "";
  }
});

text.addEventListener("input", () => {
  console.log(text.value);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
});

ul.addEventListener("click", (e) => {
  const btnDelete = e.target.closest(".btn-trash");

  if (btnDelete) {
    const item = btnDelete.closest("li");
    item.remove();

    const toast = document.createElement("div");
    toast.innerText = "Item removido com sucesso!";
    toast.classList.add("toast-sucess");

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  if (e.target.type === "checkbox") {
    const paragrafo = e.target.nextElementSibling;

    paragrafo.classList.toggle("taskEnd");
  }
});
