import { use, useEffect, useState } from 'react'
import Blog from './Blog'
const Blogs = ({handleAdd}) => {
  const [blogs,setBlogs]=useState([])
  useEffect(()=>{
    fetch("blogs.json")
    .then(res=>res.json())
    .then(data=>setBlogs(data))
    

  },[])
  console.log(blogs)
  return (
    <div>
      <h1 className='text-2xl'>Total: {blogs.length}</h1>
    <div className="all-blogs grid grid-cols-2 ">
      {blogs.map((blog)=><Blog blog={blog} handleAdd={handleAdd}></Blog>)}
    </div>

    </div>
    
  )
}

export default Blogs
