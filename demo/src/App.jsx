import React, { useState } from 'react'
import Card from './component/Card'

const App = () => {
  const students = [
  {
    name: "Ankit Chauhan",
    fatherName: "Rajesh Chauhan",
    rollNo: 101,
    dob: "2004-05-12",
    course: "B.Tech Computer Science"
  },
  {
    name: "Riya Sharma",
    fatherName: "Mahesh Sharma",
    rollNo: 102,
    dob: "2003-11-21",
    course: "B.Com"
  },
  {
    name: "Aman Verma",
    fatherName: "Suresh Verma",
    rollNo: 103,
    dob: "2004-01-05",
    course: "B.Sc Mathematics"
  },
  {
    name: "Neha Singh",
    fatherName: "Tarun Singh",
    rollNo: 104,
    dob: "2003-07-18",
    course: "BA English"
  },
  {
    name: "Rohit Kumar",
    fatherName: "Devendra Kumar",
    rollNo: 105,
    dob: "2004-09-10",
    course: "BCA"
  }
];
const [data, setdata] = useState(students);
const deleteHandler =(rollnokey)=>{
  const updatedata =  data.filter(students => students.rollNo !== rollnokey);
  setdata(updatedata);
 }
 


  return (
    <div className='flex flex-wrap gap-20 m-30'>
      {data.map(function(elem,idx){
        return(
          <Card element = {elem} key = {elem.rollNo} onDelete = {()=>{deleteHandler(elem.rollNo)}}/>   )
      })}
    </div>
  )

}
export default App