'use client'
import React, { useState } from 'react'

const page = () => {
  const [title, settitle] = useState("")
  const [desc, setdesc] = useState("")
  const [mainTask, setmainTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault()
    setmainTask([...mainTask, { title, desc }]);
    settitle("")
    setdesc("")
    console.log(mainTask)
  }
  const deleteHandler =(i)=>{
    let copytask =[...mainTask]
    copytask.splice(i,1)
    setmainTask(copytask)
  }

  let renderTask = <h2 className='m-8'>No Task Available</h2>

  if(mainTask.length>0){
    renderTask = mainTask.map((t, i) => {
    return (
      <li key={i}className='flex items-center justify-between' >
        <div className='flex justify-between mb-5 w-2/4'>
          <h5 className='text-xl font-semibold m-3'>{t.title}</h5>
          <h6 className='text-xl font-semibold m-3'>{t.desc}</h6>

        </div>
        <button onClick={()=>{
          deleteHandler(i)
        }} className='bg-red-500 text-white text-xl font-semibold m-4 p-4 rounded'>Delete</button>
      </li>
    );
  });
  }
  return (
    <>

      <h1 className='bg-black text-white p-5 text-3xl font-bold text-center '> My Todo List</h1>

      <form onSubmit={submitHandler}>
        <input type="text" className='text-2xl border-zinc-800 border-2 m-5 px-3 py-4 ' placeholder="Enter Task here"

          value={title}
          onChange={(e) => {
            settitle(e.target.value)
          }}

        />

        <input type="text" className='text-2xl border-zinc-800 border-2 m-5 px-3 py-4 ' placeholder="Enter Description here"

          value={desc}
          onChange={(e) => {
            setdesc(e.target.value)
          }}


        />

        <button className='bg-black  text-white px-3 py-4 m-5 text-2xl font-bold rounded '>Add Task</button>
      </form>
      <hr />

      <div className='p-8 bg-slate-200'></div>
      <ul>
        {renderTask}
      </ul>

    </>

  )
}

export default page

