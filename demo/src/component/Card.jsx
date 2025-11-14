import React from 'react';
const Card = ({element,onDelete}) => {
  return (
    <div className=' holder h-100 w-150 rounded-xl bg-amber-300'>
      <div className="profile flex justify-start gap-4 py-2 px-2 mb-2  items-center">
        <img className='h-20 w-20 object-cover rounded-full inset-shadow-gray-950' src='/Image/DSC_1174-2.jpg'/>
        <h2 className='font-stretch-200% font-bold  '>{element.name}</h2>
      </div>
      <div className="details overflow-auto whitespace-pre-wrap flex flex-col justify-between gap-7 p-5  border-t-2">
        <h3>Roll-No                    :      {element.rollNo}</h3>
        <h3>Course                     :     {element.course}</h3>
        <h3>DOB                         :     {element.dob}</h3>
        <h3>Father's Name        :     {element.fatherName}</h3>
      </div>
      <div className="del flex items-center justify-center">
        <button onClick={()=>{onDelete()}} className='bg-red-400 rounded  p-2 font-medium'>Delete</button>
      </div>
    </div>
  );
};

export default Card;
