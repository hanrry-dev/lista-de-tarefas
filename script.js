var input = document.getElementById("taskInput");
var btn = document.getElementById("addTaskBtn");
var lista = document.getElementById("taskList");

btn.addEventListener("click", function() {
    var li = document.createElement('li');
    li.innerHTML = input.value;
    lista.appendChild(li);
    
    var removerBtn = document.createElement("button");
    removerBtn.innerHTML = "X";

    removerBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(removerBtn);
            
    })



