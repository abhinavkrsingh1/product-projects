"use client";

import React, { useEffect ,useState} from 'react'

const page = () => {
  const [data1, setdata] = useState([])
console.log(data1);
  useEffect(() => {
    async function fetchData() {
      const response = await fetch('https://dummyjson.com/todos')
      const data = await response.json()
      setdata(data)
    }
    fetchData()
  }, [])
  
    
  
    return (
      <div>
        {data1.todos && data1.todos.map((todo) => (
         <div key-={todo.id}>
          <p>{todo.todo}</p>
          <p>complete: {todo.completed ? 'Yes' : 'No'}</p>
         </div>
        ))}
      </div>
    )
}

export default page