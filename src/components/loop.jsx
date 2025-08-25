import ListTodo from "./listtodo";

function Loop({name,delteitem}){
    return(
        <>
        {name.map(item=><ListTodo  tododate={item.tododate} todoname={item.todoname} delteitem={delteitem}></ListTodo>)}




        </>
    )

}
export default Loop;