import { useState } from "react";
import { API } from "../api/api";
import { useNavigate } from "react-router-dom";

function CreateTask(){
    const navigate = useNavigate();

    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");

    const createTask = async(e)=>{e.preventDefault();
    
        try{
            await API.post("/tasks/",{title,description});
            alert("Task Created");
            navigate("/dashboard");
        }
        
        catch(err){
            console.log(err);
        }
    };
    
    return(
    <div className="dashboard">
        <h2 style={{marginBottom:"20px"}}>Create Task</h2>
        <form onSubmit={createTask}>
            <input type="text" placeholder="Task Title" value={title} onChange={(e)=>setTitle(e.target.value)} required/>
            <textarea placeholder="Task Description" value={description} onChange={(e)=>setDescription(e.target.value)} required/>
                <button type="submit">Create Task</button>
        </form>
    </div>
    );
}

export default CreateTask;