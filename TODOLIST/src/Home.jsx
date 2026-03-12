import { useEffect, useState } from 'react'
import Create from './Create'
import axios from 'axios';
import { BsCCircle, BsCircleFill, BsFillCheckCircleFill, BsFillTrashFill } from 'react-icons/bs';


function Home() {
    const [todos,settodos]=useState([]);

    const fetchtodos=()=>{
        axios.get('http://localhost:5000/get')
        .then(result => settodos(result.data))
        .catch(err => console.log(err))
    };

    useEffect(()=>{
        fetchtodos();
    },[]);

    const handleEdit=(id)=>{
          axios.put('http://localhost:5000/update/'+id)
        .then(result => location.reload())
        .catch(err => console.log(err))
    }

    const handledelete=(id)=>{
        axios.delete('http://localhost:5000/delete/'+id)
        .then(result => location.reload())
        .catch(err => console.log(err))
    }

    

 
  return (
    <div className='home'>
        <h2 >Todo List</h2>
         <Create todos={todos} settodos={settodos} />
        {
            todos.length===0?
            <div><h2>no record</h2></div>
            :
            todos.map(todo=>(
                <div className='task' key={todo._id}>
                    <div className='checkbox' onClick={()=>handleEdit(todo._id)} >
                    {todo.done?
                    <BsFillCheckCircleFill className='icon'></BsFillCheckCircleFill> 
                    :<BsCircleFill className='icon'/> 
                     }    
                    <p className={todo.done ? 'line_through' : ''}>{todo.task}</p>
                    </div>
                    <div>
                        <span><BsFillTrashFill className='icon' 
                        onClick={()=>handledelete(todo._id)} ></BsFillTrashFill></span>
                    </div>
                    </div>
                    
            ))
        }
    </div>
  )
}

export default Home 