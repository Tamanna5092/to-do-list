const inputBox = document.getElementById("input-box");
const listContainers = document.getElementById("list-containers");

function addTask() {
  const taskText = inputBox.value;
  if (taskText === "") {
    Swal.fire({
      icon: "error",
      text: "Please write down a task before adding!",
      confirmButtonColor: '#ff5945',
      customClass: {
      confirmButton: 'hoverButtonColor'
    },

    });
    return;
  } else {
    let li = document.createElement("li");
    li.innerHTML = `<div><input class="checked" type="checkbox">${taskText}</div> <span><i class="fa-solid fa-remove icon"></i></span>`;
    listContainers.appendChild(li);
    inputBox.value = "";
    li.addEventListener("click", handleTaskClick);

    saveDataInLocalStorage();
    Swal.fire({
      text: "Added Your To Do Task!",
      icon: "success",
      showConfirmButton: false,
      timer: 1500,
    });
  }
}

function handleTaskClick(e) {
  // remove data
  const clickedElementTag = e.target.tagName;
  const li = e.currentTarget;
  if (clickedElementTag === "I" || clickedElementTag === "SPAN") {
    li.remove();
    saveDataInLocalStorage();
    Swal.fire({
      text: "Remove To Do List!",
      icon: "success",
      showConfirmButton: false,
      timer: 1500,
    });
    return;
  }
  //   checkbox checked
  li.classList.toggle("checked-task");
  const checkbox = li.querySelector('input[type="checkbox"]');
  if (checkbox) {
    checkbox.checked = li.classList.contains("checked-task");
  }
  saveDataInLocalStorage();
}

// store data in local storage
function saveDataInLocalStorage() {
  localStorage.setItem("data", listContainers.innerHTML);
}

// get data from local storage
function getDataFromLocalStorage() {
  listContainers.innerHTML = localStorage.getItem("data") || "";
  listContainers.querySelectorAll("li").forEach((li) => {
    li.addEventListener("click", handleTaskClick);

    // checkbox checked after refresh
    const checkbox = li.querySelector('input[type="checkbox"]');
    if (li.classList.contains("checked-task") && checkbox) {
      checkbox.checked = true;
    }
  });
}
getDataFromLocalStorage();
