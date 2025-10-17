import axios from 'axios'
import React, { useEffect, useState } from 'react'
import styles from "./Todo.module.css"
import AddIcon from '@mui/icons-material/Add';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';
import BackspaceIcon from '@mui/icons-material/Backspace';
import BookmarksIcon from '@mui/icons-material/Bookmarks';

const Todo = () => {


const [todoValue, setTodoValue] = useState("")
const [allTodoDataArr, setAllTodoDataArr] = useState([])

useEffect(() => {
  getTodo()
}, []);

const addTodo=async ()=>{
    try {
if(!todoValue){
                alert("Input Feild Recquired !")
                return 
            }
        const todoValueObj={
            todoValue,
        }

        const response=await axios.post(`http://localhost:5000/createTodo`,todoValueObj)
        console.log(response)
        getTodo()
        setTodoValue("")
        
    } catch (error) {
        alert(error.message)
    }

}

const getTodo=async ()=>{
        try {

        

        const response=await axios.get(`http://localhost:5000/getAllTodo`)
        
        setAllTodoDataArr([...response.data.data])
        // const allTodoDataArr=response.data.data

        console.log(response.data.data)
        
       

        
    } catch (error) {
        alert(error.message)
    }
}
const delAll=async ()=>{
        try {

        

        const response=await axios.get(`http://localhost:5000/deleteAllTodo`)
            getTodo()

        
       

        
    } catch (error) {
        alert(error.message)
    }
}


const [editValue, setEditValue] = useState("")
const [status, setStatus] = useState(null)
const updTodo=async (id)=>{
        try {
          
            if(!editValue){
               alert("Input Feild Recquired")
            //    setStatus(null)
                return
                
                
            }

        console.log(id)
        // const userInput=prompt("Enter updated Todo Value")
        const updValueObj={
            todoValue:editValue
        }

        const response=await axios.put(`http://localhost:5000/updateTodo/${id}`,updValueObj)
        setStatus(null)
        setEditValue("")
            getTodo()

        
       

        
    } catch (error) {
        alert(error.message)
    }
}


const editHandler=(index)=>{
    setStatus(index)
}


const delTodo=async (id)=>{
        try {

        console.log(id)

        const response=await axios.delete(`http://localhost:5000/deleteTodo/${id}`)
            getTodo()

        
       

        
    } catch (error) {
        alert(error.message)
    }
}

  return (
    <>
    <h1 className={styles.heading}>FULL STACK TODO APP</h1>
    <div className={styles.mainContainer}>
        <h1></h1>
        <div className={styles.inputContaner}>
            <input placeholder='Enter Todo Value' type="text"  onChange={(e)=>setTodoValue(e.target.value)}
                value={todoValue}
            />
            <div className={styles.btnContainer}>
            <button onClick={addTodo}><AddIcon/></button>
            <button onClick={delAll}><DeleteForeverIcon/></button>

            </div>
        </div>

        <div className={styles.mainListContainer}>
            <ul className={styles.unOrderListContainer}>
           {
            allTodoDataArr.map((obj,index)=>{

                

                return status==index?  (
                    <div className={styles.condInput} key={obj.id}>
                        <input placeholder='Enter Updated Value' type="text" onChange={(e)=>setEditValue(e.target.value)}/>
                        <button onClick={()=>updTodo(obj._id)}><BookmarksIcon fontSize='small'/></button>
                    </div>
                ):(
                    <div key={obj.id}>
                        <li >
                            {obj.todoValue} 
                          <div  className={styles.listBtn}>
                            {/* <button onClick={()=>updTodo(obj._id)}><EditIcon fontSize="x-small" /></button> */}
                            <button onClick={()=>editHandler(index)}><EditIcon fontSize="x-small" /></button>
                            <button onClick={()=>delTodo(obj._id)}><BackspaceIcon fontSize="x-small"/></button>
                            </div>
                        </li>
                    </div>

                )
            })
           }
            </ul>
        </div>

    </div>
    </>
  )
}

export default Todo