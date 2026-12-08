import { useEffect, useState } from 'react';
import { Link  } from 'react-router-dom';
import {Trash,SquarePen} from "lucide-react"
export function Billing(){

    const [user,SetUser]=useState({})

    const id=localStorage.getItem("id")
    const getdata=async()=>{

       let res=await fetch(`http://localhost:6089/user/${id}`)

       let  data=await res.json()

        SetUser(data)
    }    
    useEffect(()=>{getdata()},[])

    let [items,setitems]=useState("")
    let [price,setprice]=useState("")
    let [qty,setqty]=useState("")
    

    const add=async()=>{
        let product={
        items:items,
        price:price,
        qty:qty,
        }
    try{
       const response=await fetch(
      "http://localhost:6089/product",
      {
        method:"POST",
        headers:{
          "content-type":"application/json",
        },
        body:JSON.stringify(product),
      }
    );
        if(response.ok){
      
      alert("itemsadded")
       
    }
    
    }
    catch{
       alert("error")
    }
    }
    
    const [product,setproduct]=useState([])
     const getproduct=async()=>{

       let res=await fetch(`http://localhost:6089/product`)

       let  data=await res.json()

        setproduct(data)
    }    
    useEffect(()=>{getproduct()},[])
    const [pid,setdelete]=useState()


    let deletitem=()=>{
    
        fetch(`http://localhost:6089/product/delete/${pid}`,

             {
        method:"DELETE",
        headers:{
          "content-type":"application/json",
        },

      }
        )
    }
    let [newitems,setnewitems]=useState("")
    let [newprice,setnewprice]=useState("")
    let [newqty,setnewqty]=useState("")

    const edit=async()=>{
        let product={
        items:newitems,
        price:newprice,
        qty:newqty,
        }
    try{
       const response=await fetch(
      `http://localhost:6089/product/edit/${pid}`,
      {
        method:"put",
        headers:{
          "content-type":"application/json",
        },
        body:JSON.stringify(product),
      }
    );
        if(response.ok){
      
      alert("itemsadded")
       
    }
    
    }
    catch{
       alert("error")
    }
    }
    const total = product.reduce((sum, items) => {
    return sum + Number(items?.price) * Number(items?.qty);
}, 0);
    return<>
    <div>
        <div>
            <h2>billing details</h2>
        </div>
        customer name:{user?.customer_name}<br/>
        phone number:{user?.phone_number}
        <div>
            <table border={1}>
                <tr>
                    <th>items</th><th>price</th><th>qty</th><th>amount</th>
                </tr>
                {product.map((items, index) => (
    <tr key={index}>
        <td>{items?.items}</td>
        <td>{items?.price}</td>
        <td>{items?.qty}</td>
        <td>{Number(items?.price) * Number(items?.qty)}</td>
    </tr>
))}
<tr><th colSpan={3}>tottal</th><td>{total}</td></tr>
                <tr>
               
                    <td><input type="text" onChange={e=>setitems(e.target.value)}/></td>
                    <td><input type="number" onChange={e=>setprice(e.target.value)}/></td>
                    <td><input type="number" onChange={e=>setqty(e.target.value)}/></td>
                    <td></td>
                </tr>

            </table>
            <button onClick={add}>add</button>
            <button>calculat</button>
        </div>
        <button><Link to="/invoice">submit</Link></button><br/>
      
       <select onChange={e=>setdelete(e.target.value)}>
        {product.map((items)=>( <option value={items._id}>{items?.items}-{items?.price} </option>))}       
       </select>
       <Trash onClick={deletitem} /><SquarePen onClick={edit}/>
       item:<input type='text'onChange={e=>setnewitems(e.target.value)}/>price:<input type='numbet'onChange={e=>setnewprice(e.target.value)}/>
       qty:<input type='number'onChange={e=>setnewqty(e.target.value)}/>
    </div>
    </>
}