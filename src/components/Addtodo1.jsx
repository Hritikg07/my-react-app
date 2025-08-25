import { useState } from "react";

function Addtodo1({onNewItem}){
const[todoName,setTodoname]=useState();
const[duedate,setduedate]=useState();
const handlerNameChange=(event)=>{
setTodoname(event.target.value);
}
const handlerdateChange=(event)=>{
  setduedate(event.target.value);
}
const handlerAddButtonClicked=()=>{
onNewItem(todoName,duedate);
setTodoname("");
setduedate("");
}

    return (
    <div class="container text-center">
  
    <div class="row ">
      <div class="col-6 hri-input">
        <input type='text' value={todoName} placeholder='Add todo' onChange={handlerNameChange}></input>
      </div>
      <div class="col-4 ">
         <input type='date' value={duedate} onChange={handlerdateChange} ></input>
      </div>
      <div class="col-2">
        <div hri-input >
        <button type="button" class="btn btn-danger hri-button" onClick={handlerAddButtonClicked}>Add</button>
        </div>
      </div>
    </div>
    </div>
    )
}
export default Addtodo1;