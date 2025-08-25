function ListTodo({tododate,todoname,delteitem}){

    return (
    <div class="container ">
  


     <div class="row hri-row">
      <div class="col-6 ">
      
        {todoname}
     
      </div>
      <div class="col-4">
        
         {tododate}
       
      </div>
      <div class="col-2">
      
        <button type="button" class="btn btn-success hri-button" onClick={()=>delteitem(todoname)}>Delete</button>
    
      </div>
    </div>
    </div>
    )
}
export default ListTodo;