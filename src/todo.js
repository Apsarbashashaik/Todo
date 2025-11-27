import { useState } from "react"

function Todo()
{
    let [todo,update]=useState([
        {
             "tid":1,
           "todovalue":"i want to be a good person" 
        }
       
    ])
    let [inc,uinc]=useState(2)
    function Addme()
    {
        let tvalue=document.getElementById("tdata").value
        console.log(tvalue)
        update([
            ...todo,
            {
                "todovalue":tvalue,
                "tid":inc
            }
        ])
        uinc(++inc)
    }
    function Del (val)
    {
        let newtodo=todo.filter((item)=>{
            return item.tid!==val
        }
    )
    console.log(newtodo)
    update(newtodo)
    }
    return(
        <div id="todo">
               <div id="search">
                   <input type="email" class="form-control"  aria-describedby="emailHelp"id="tdata"></input>
                    <button type="submit" class="btn btn-primary"onClick={()=>{Addme()}}>Add me</button>
                  </div>
                  <ul class="list-group">
                     {
                        todo.map((item)=>
                        {
                           return(
                             <li class="list-group-item">
                                <p>{item.todovalue}</p>
                                <button className="btn btn-danger"onClick={()=>{Del(item.tid)}}>del</button>
                             </li>
                           )
                          
                        })
                     }
                   </ul>
        </div>
    )
}
export default Todo