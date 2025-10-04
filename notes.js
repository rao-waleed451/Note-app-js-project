const notesContainer=document.querySelector(".text")
const createBtn=document.querySelector(".btn")
let notes=document.querySelectorAll(".input-box")



function saveData(){
    localStorage.setItem("data",notesContainer.innerHTML)
}

function addNotes(){
    let newPara=document.createElement("p");
    let img=document.createElement("img")
    newPara.setAttribute("contenteditable","true");
    newPara.className="input-box"
    img.src="images/delete.png"
    notesContainer.appendChild(newPara).appendChild(img)
    saveData()
    
}


createBtn.addEventListener("click",addNotes)
notesContainer.addEventListener("click",(e)=>{
    if(e.target.tagName=="IMG"){
        e.target.parentElement.remove()
        saveData()
        
    }else if(e.target.tagName=="P"){
        notes=document.querySelectorAll("p")
        notes.forEach(note=>{
            note.onkeyup=function(){
                saveData();
            }
        })

    }
})
function getData() {
    const savedData = localStorage.getItem("data");
    if (savedData) {
        notesContainer.innerHTML = savedData;
    }
}
getData();

