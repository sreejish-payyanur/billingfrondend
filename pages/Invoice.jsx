import { useEffect,useState } from "react"

 function Invoice(){
  const [user,SetUser]=useState([])
  
   const getuser=async()=>{

       let res=await fetch(`http://localhost:6089/user`)

       let  data=await res.json()

        SetUser(data)
    }    
    useEffect(()=>{getuser()},[])
    const [uid,setuid]=useState()

     const [product,Setproduct]=useState([])
  
   const getproduct=async()=>{

       let res=await fetch(`http://localhost:6089/product`)

       let  data=await res.json()

        Setproduct(data)
    }    
    useEffect(()=>{getproduct()},[])
    
 

    return<>
    <div>
        <h1>invoice</h1>
        choose  costomer:<select onChange={e=>SetUser(e.target.value)}>      
       {user.map((items)=>( <option value={items._id}>{items?.customer_name} </option>))}    
             </select>
        select items:<select onChange={e=>Setproduct(e.target.value)}>
            {product.map((items)=>( <option value={items?._id}>{items?.items}_{items?.price} </option>))} 
        </select>
       
    </div>
    </>
}
export default Invoice