const notesBtn=document.querySelector(".btn");
const textContainer=document.querySelector(".text");

function saveData(){
    localStorage.setItem("data",textContainer.innerHTML)
}
function getData(){
    let data=localStorage.getItem("data");
    if(data){
        textContainer.innerHTML=data
    }
}
getData()

function addPara(){
    let newPara=document.createElement("p");
    let img=document.createElement("img")
    img.src="images/delete.png"
    newPara.className="input-box";
    newPara.setAttribute("contenteditable","true");
    newPara.appendChild(img)
    textContainer.appendChild(newPara)
    saveData()
    

}
textContainer.addEventListener("click",(e)=>{
  if(e.target.tagName=="IMG"){
    e.target.parentElement.remove()
    saveData()
  }else if(e.target.tagName=="P"){
    let notes=document.querySelectorAll(".input-box");
    notes.forEach((note)=>{
        note.onkeyup=function(){
            saveData()
        }
    })
  }
})

notesBtn.addEventListener("click",addPara)