import  { useState } from "react";
import { MdBookmarkAdded } from "react-icons/md";
import { FcApproval } from "react-icons/fc";
const Blog = ({blog,handleAdd}) => {
  console.log(blog);
  const [purchase,setPurchase]=useState(false);
  const handlePurchase=()=>{
    setPurchase(true);
  }
  return (
    <div className='m-4'>
     <h1>{blog.id}</h1>
      <div className="card bg-base-100 w-96 shadow-sm   ">
         
  <figure>
    {/* <img
      src={blog?.image} 
      alt="Restaurant Logo" />
      <h3>category:{blog?.category}</h3> */}
  </figure>
  <div className="card-body border-2min-h-screen bg-gradient-to-r from-purple-300 via-blue-200 to-indigo-200 rounded-lg shadow-md">
    <div className='menu'>
      <p>Menu: {blog?.name}</p>
    </div>
    <h2 className="card-title">Description</h2>
    <p>{blog?.description}</p>
    <div>
      <p>Price: {blog?.price}</p>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}> 
       <div><FcApproval 
       onClick={()=>handleAdd(blog)} size={30} /></div>
    <div className="card-actions justify-end">
      <button className="btn btn-primary"onClick={handlePurchase}disabled={purchase}> {purchase ? "✅ Thank you" : "Mark"}</button>
    </div>
    </div>
   
  </div>
</div>
    </div>
  );
};

export default Blog;