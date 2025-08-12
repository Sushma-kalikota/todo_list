import './TodoApp.css';
import { useState } from 'react'
import React from 'react'

const TodoApp = () => {

  const[text,setText]=useState(" ");
  const[tasks,setTasks]=useState([]);

  const handleChange=(event)=>{
    setText(event.target.value);
  };

  const handleAddTask=()=>{
    if(text.trim()==="")return;//if input empty comes out of the function
    const newTask={text,completed:false};
    setTasks([...tasks,newTask]);
    setText("");
  }
  const handleToggleComplete=(taskIndex)=>{
    const updatedTasks=[...tasks];
    updatedTasks[taskIndex].completed=!updatedTasks[taskIndex].completed;
    setTasks(updatedTasks);
  };
  return (
    <div className='page-bg'>
    <div className='container'>
      <h3>TO-DO-LIST</h3>
      <input type="text" autoFocus="autofocus" value={text} onChange={handleChange} placeholder='Enter the task'/>
      <button className='btn' onClick={handleAddTask}>Add Task</button>
      <ul>
        {tasks.map((task,index)=>(
            <li key={index}>
              <input 
              type="checkbox" 
              checked={task.completed}
              onChange={()=>handleToggleComplete(index)}
              />
              <span className={task.completed ? 'strikethrough' : ''}>
                {task.text}
              </span>
            </li>
        ))}
      </ul>
    </div>
    </div>
  )
}

export default TodoApp
