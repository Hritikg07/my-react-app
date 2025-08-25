import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Addtodo from './components/Addtodo'
import Addtodo1 from './components/Addtodo1'
import Loop from './components/loop'
import './App.css'
import Welcome from './components/welcome'

function App() {
  
  const [obj,setnewobj]=useState([]);
const handlerNewitem=(itemname,itemdate)=>{
const newobj=[...obj,{todoname: itemname,
tododate:itemdate}];
setnewobj(newobj);


}

const delteitem=(todoitemname)=>{
  const newobj=obj.filter(item=>item.todoname !==todoitemname);
  setnewobj(newobj);
console.log(`Itemdeleted ${todoitemname}`)
}
  return (<>
  <Addtodo></Addtodo>
  <Addtodo1 onNewItem={handlerNewitem}></Addtodo1>
<center>{obj.length===0 && <Welcome> </Welcome>}</center> 
<Loop name={obj} delteitem={delteitem}></Loop>
 



 
  </>
  )
}

export default App
