
import React,{useState,useEffect} from "react"
import { TextField, Button, Stack } from "@mui/material"

function StudentForm({addStudent,editingStudent,updateStudent}){

const [student,setStudent] = useState({
name:"",
email:"",
age:""
})

useEffect(()=>{
if(editingStudent){
setStudent(editingStudent)
}
},[editingStudent])

const validateEmail=(email)=>{
return /\S+@\S+\.\S+/.test(email)
}

const handleSubmit=(e)=>{
e.preventDefault()

if(!student.name || !student.email || !student.age){
alert("All fields required")
return
}

if(!validateEmail(student.email)){
alert("Invalid email")
return
}

if(editingStudent){
updateStudent(student)
}else{
addStudent(student)
}

setStudent({name:"",email:"",age:""})
}

return(

<form onSubmit={handleSubmit}>

<Stack direction="row" spacing={2} sx={{marginBottom:2}}>

<TextField
label="Name"
value={student.name}
onChange={(e)=>setStudent({...student,name:e.target.value})}
/>

<TextField
label="Email"
value={student.email}
onChange={(e)=>setStudent({...student,email:e.target.value})}
/>

<TextField
label="Age"
type="number"
value={student.age}
onChange={(e)=>setStudent({...student,age:e.target.value})}
/>

<Button variant="contained" type="submit">
{editingStudent ? "Update" : "Add"}
</Button>

</Stack>

</form>

)

}

export default StudentForm
