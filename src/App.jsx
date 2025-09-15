import { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import './App.css'
import Blogs from './Components/Blogs/Blogs'

function App() {
 const [add,setAdd]=useState([]);

 const handleAdd=(blog)=>{
   setAdd([...add,blog]);

 }

 console.log(add)
const totalPrice = add.reduce((sum, item) => sum + item.price,0);
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-300 via-blue-200 to-indigo-200">
      
      
        <Navbar/>
        
        <div className="main-container flex text-center">
          <div className="left-container w-[70%]">
            <Blogs handleAdd={handleAdd}/>
            </div>
            <div className="right-container w-[30%] p-4  text-gray-800 text-center">
  <h2 className="text-2xl font-bold text-indigo-600 mb-4">
    🧾 Your Bill
  </h2>
        
            <h1>Added food : {add.length}</h1>
           <div>
      <h3 className="text-lg font-semibold text-black mb-2">Food Names:</h3>
      {add.length === 0 ? (
        <p className="text-black/80">No food added yet</p>
      ) : (
        <ul className="list-disc list-inside text-black">
         {add.map((add, index) => (
          <li key={index}>{add.name}</li>
         ))}
        </ul>
      )}
        <h1 className="text-xl font-bold text-black mb-4">
            Total Price: {totalPrice}$ 
          </h1>
    </div>
          </div>
        </div>
    </div>
  )
}

export default App
