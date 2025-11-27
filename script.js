const addBtn = document.getElementById("addBtn");
const resetBtn = document.getElementById("resetBtn");
const input = document.getElementById("inputt");
const taskList = document.getElementById("tasklist");
const popup = document.getElementById("popup");
const close = document.getElementById("close");
function showPopup(title, message) {
    popup.querySelector("h3").textContent = title;
    popup.querySelector("p").textContent = message;
    popup.style.display = "flex";
}
close.addEventListener("click", () => {
    popup.style.display = "none";
});
const bg = document.querySelector('.background');
for (let i = 0; i < 30; i++) {
    const span = document.createElement('span');
    span.style.left = Math.random() * 100 + 'vw';
    span.style.animationDuration = 5 + Math.random() * 10 + 's';
    span.style.width = span.style.height = 5 + Math.random() * 15 + 'px';
    bg.appendChild(span);
}
addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") {
        showPopup("No Input ❌", "There is no input to add !");
        return; // يوقف تنفيذ باقي الكود
    }
    if (!document.querySelector("#tasktitle")) {
        const h2 = document.createElement("h2");
        h2.id = "tasktitle";
        h2.textContent = "My Tasks:";
        taskList.parentNode.insertBefore(h2, taskList);
    }
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    li.appendChild(checkbox);
    const textSpan = document.createElement("span");
    textSpan.textContent = "  " + input.value + "  ";
    li.appendChild(textSpan);
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "x";
    cancelBtn.style.cursor = "pointer";
    cancelBtn.style.width = "20px";
    cancelBtn.style.height = "20px";
    cancelBtn.style.border = "none";
    cancelBtn.style.borderRadius = "10px";
    cancelBtn.style.background = "rgba(205,35,35,1)";
    cancelBtn.style.color = "white";
    li.appendChild(cancelBtn);
    cancelBtn.addEventListener("click", () => {
        li.remove();
        if (taskList.children.length === 0) {
            const h2 = document.getElementById("tasktitle");
            if (h2) h2.remove();
        }
    });

    checkbox.addEventListener("click", () => {
        if (checkbox.checked) {
            textSpan.style.textDecoration = "line-through";
            textSpan.style.color = "gray";
            textSpan.style.fontWeight = "300";
        } else {
            textSpan.style.textDecoration = "none";
            textSpan.style.color = "white";
            textSpan.style.fontWeight = "500";
        }
    });
    taskList.appendChild(li);
    input.value = "";
    showPopup("Task Added", "A new task has been added successfully!");
});
resetBtn.addEventListener("click", () => {
    if(taskList.children.length===0){
        showPopup("No Tasks!!","There is no Tasks to Remove !");
 
    }else{
            taskList.textContent = "";
            const h2 = document.getElementById("tasktitle");
            if (h2) h2.remove();
            input.value = "";
            showPopup("Tasks Cleared", "All tasks have been removed.");
    }
});




//Thanks for watching
//Still have any questions?
//leave it in comments or contact with me via linkedin or instagram

