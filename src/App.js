
import React,{useState,useEffect} from "react"
import StudentForm from "./components/StudentForm"
import StudentTable from "./components/StudentTable"
import { Container, Typography, TextField } from "@mui/material"

function App(){

const [students,setStudents] = useState([])
const [editingStudent,setEditingStudent] = useState(null)
const [loading,setLoading] = useState(true)
const [search,setSearch] = useState("")

useEffect(()=>{
const saved = localStorage.getItem("students")

if(saved){
setStudents(JSON.parse(saved))
}else{
setStudents([
{id:1,name:"Rahul",email:"rahul@gmail.com",age:22},
{id:2,name:"Priya",email:"priya@gmail.com",age:21}
])
}

setTimeout(()=>setLoading(false),1000)

},[])

useEffect(()=>{
localStorage.setItem("students",JSON.stringify(students))
},[students])

const addStudent=(student)=>{
student.id=Date.now()
setStudents([...students,student])
}

const updateStudent=(student)=>{
setStudents(students.map(s=>s.id===student.id?student:s))
setEditingStudent(null)
}

const deleteStudent=(id)=>{
if(window.confirm("Delete this student?")){
setStudents(students.filter(s=>s.id!==id))
}
}

const filtered = students.filter(s=>
s.name.toLowerCase().includes(search.toLowerCase()) ||
s.email.toLowerCase().includes(search.toLowerCase())
)

return(

<Container maxWidth="md">

<Typography variant="h4" sx={{marginTop:4,marginBottom:2}}>
Students Management
</Typography>

<TextField
label="Search Student"
fullWidth
value={search}
onChange={(e)=>setSearch(e.target.value)}
sx={{marginBottom:2}}
/>

{loading ? (
<Typography>Loading students...</Typography>
) : (
<>
<StudentForm
addStudent={addStudent}
editingStudent={editingStudent}
updateStudent={updateStudent}
/>

<StudentTable
students={students}
filteredStudents={filtered}
deleteStudent={deleteStudent}
setEditingStudent={setEditingStudent}
/>
</>
)}

</Container>

)

}

export default App
