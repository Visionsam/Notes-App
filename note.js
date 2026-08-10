
const input=document.getElementById('input')
// const btn=document.querySelector('.btn')
// btn.addEventListener('click',()=>{
//    let para=document.createElement('p')
//    para.className="int"
//    para.setAttribute("contenteditable","true")
//    input.appendChild(para)
// })
function btn(){
   const par=document.createElement('p')
   const dustbin=document.createElement('img')
   const pen=document.createElement('img')
   par.className="int";
   par.setAttribute("contenteditable","true")
   dustbin.style.cursor="pointer"
   pen.style.cursor="pointer"

   dustbin.src="image/dustbin.png"
   pen.src="image/pencil.png"
   pen.className="pencil"
   dustbin.className="basket"
   input.appendChild(par).append(pen,dustbin)
}


function showNotes() {
  input.innerHTML-localStorage.getItem('notes')
}
showNotes()


function updateStorage(){
   localStorage.setItem('notes',input.innerHTML)
}
input.addEventListener('click',function(e){
      if(e.target.tagName==='IMG'){
         console.log(e);
         
         e.target.parentElement.remove()
         updateStorage();
      }
      else if( e.target.tagName==='p'){
         int=document.querySelectorAll('.int')
         int.forEach(element => {
           element.onkeyup=function(){
            updateStorage();
           } 
         });
      }
   })
