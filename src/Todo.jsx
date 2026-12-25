import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import './todo.css';

function Todo(){

    let [todo, setTodo] = useState([
        { task: "sample task" ,id: uuidv4() , isDone: false}
    ]);
    let [newtodo, setNewTodo] = useState();

    function addNewTask(){
        setTodo((prevtodos)=>{
            return [...prevtodos, { task:newtodo, id:uuidv4(), isDone:false}]
        })
        setNewTodo("");
    }

    function updateNewTodo(event){
        setNewTodo(event.target.value);
    }

    function deleteTask(id){
        // setTodo((prevtodos)=>{         logic 1st - scallable and acha hai 
        //     return prevtodos.filter((todo)=>{
        //         return todo.id !== id ;    
        //     })
        // })
        setTodo(todo.filter((todo)=> todo.id != id));  // sop logic but not reccomended
    }
    
    function markIsAllDone(){
        setTodo((prevtodos)=>(
            prevtodos.map((todo)=>{
                return{
                    ...todo,
                    isDone:true
                }
            })
        ))
    };

    function markIsDone(id){
         setTodo((prevtodos)=>(
            prevtodos.map((todo)=>{
                if(todo.id == id){
                    return{
                        ...todo,
                        isDone: true
                    }
                }
                else
                    return todo
            })
        ));
    }

    return(
        <div>
            <h1>Todo App</h1>

            <input
                placeholder="add a task "
                onChange={updateNewTodo}
                value={newtodo}
            />

            <button onClick={addNewTask}> Add </button>

            <ul>
                {
                    todo.map((txt)=>(
                        <li key={txt.id} > 
                            <span style={ txt.isDone ? {textDecorationLine:"line-through"} :{} } > {txt.task} </span> &nbsp;&nbsp;&nbsp;
                            <button onClick={()=>deleteTask(txt.id)}> Delete </button> &nbsp;&nbsp;&nbsp;
                            <button onClick={()=>markIsDone(txt.id)}> Mark as Done </button>
                            
                        </li>
                    ))
                }
            </ul>
            <br /><br /><br />
            <button onClick={markIsAllDone}>Mark All as Done </button>
            
        </div>
    )
}
export default Todo;






