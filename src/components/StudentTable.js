
import React,{useState} from "react"
import { Table,TableHead,TableRow,TableCell,TableBody,Button,Stack,TableContainer,Paper } from "@mui/material"
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"

function StudentTable({students,filteredStudents,deleteStudent,setEditingStudent}){

const [sortAsc,setSortAsc] = useState(true)

const sorted = [...filteredStudents].sort((a,b)=>{
return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
})

const downloadExcel=(data)=>{

const worksheet = XLSX.utils.json_to_sheet(data)
const workbook = XLSX.utils.book_new()

XLSX.utils.book_append_sheet(workbook,worksheet,"Students")

const buffer = XLSX.write(workbook,{bookType:"xlsx",type:"array"})

const file = new Blob([buffer],{type:"application/octet-stream"})

saveAs(file,"students.xlsx")

}

return(

<div>

<Stack direction="row" spacing={2} sx={{marginBottom:2}}>

<Button variant="outlined" onClick={()=>downloadExcel(students)}>
Download Full Data
</Button>

<Button variant="outlined" onClick={()=>downloadExcel(filteredStudents)}>
Download Filtered Data
</Button>

<Button variant="contained" onClick={()=>setSortAsc(!sortAsc)}>
Sort by Name
</Button>

</Stack>

<TableContainer component={Paper}>

<Table>

<TableHead>

<TableRow>

<TableCell>Name</TableCell>
<TableCell>Email</TableCell>
<TableCell>Age</TableCell>
<TableCell>Actions</TableCell>

</TableRow>

</TableHead>

<TableBody>

{sorted.map((s)=>(

<TableRow key={s.id}>

<TableCell>{s.name}</TableCell>
<TableCell>{s.email}</TableCell>
<TableCell>{s.age}</TableCell>

<TableCell>

<Stack direction="row" spacing={1}>

<Button variant="contained" onClick={()=>setEditingStudent(s)}>
Edit
</Button>

<Button variant="outlined" color="error" onClick={()=>deleteStudent(s.id)}>
Delete
</Button>

</Stack>

</TableCell>

</TableRow>

))}

</TableBody>

</Table>

</TableContainer>

</div>

)

}

export default StudentTable
