let inp = document.querySelector(".inp");
let adder = document.querySelector("#adder");
let comp = document.querySelector("#Completed");
let del = document.querySelector("#del");
let listContainer = document.querySelector(".list-container")
let taskarr = [];

let renderUi = () => {
    listContainer.innerHTML = "";
    taskarr.forEach((val, index) => {

        listContainer.innerHTML += `<div class="list-items">
            
            
                <p id="task" style="text-decoration : ${val.isComplete ? "line-through" : "none"};" >
                
                ${val.task}
                </p>
                <div class="btns">
                    <button class="taskbtn" id="Completed" onclick = "done(${index})">
                    ${val.isComplete ? "UNCOMPLETE" : "COMPLETE"}
                    </button>
                    <button id="del" class="taskbtn" onclick="deltask(${index})">Delete</button>
                </div>

            </div>`

    })
    inp.value = "";
};

adder.addEventListener("click", () => {
    let inpValue = inp.value;
    if (inpValue.trim() === "") {
        return;
    }

    taskarr.push({
        task: inpValue
        , isComplete: false
    });
    renderUi();

});

let deltask = (index) => {
    taskarr.splice(index, 1);
    renderUi();
};

let done = (index) => {

    taskarr[index].isComplete = !taskarr[index].isComplete;

    renderUi();

};



