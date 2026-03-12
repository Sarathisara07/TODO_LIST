import { useState } from 'react'
import axios from 'axios'

function Create() {
    const [task,settask]=useState('');
    const handleadd=()=>{
        axios.post('http://localhost:5000/add',{task:task,done:false})
        .then(result =>{
            location.reload();
        })
        .catch(err => console.log(err));
    }
  return (
    <div >
        <input className="input"  type="text" placeholder='Enter the task'  value={task} onChange={(e)=> settask(e.target.value)} />
        <button className="button" onClick={handleadd}>Add</button>
    </div>
  )
}

export default Create