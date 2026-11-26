import { Link  } from 'react-router-dom';
import { useState } from "react";

export function Homepage(){
let [customername,setcustomername]=useState("")
let [phonenumber,setphonenumber]=useState("")
const [refresh,setrefresh]=useState(false)

const upload=async()=>{
    let user={
        customer_name:customername,
        phone_number:phonenumber,
    }
    try{
       const response=await fetch(
      "http://localhost:6089/user",
      {
        method:"POST",
        headers:{
          "content-type":"application/json",
        },
        body:JSON.stringify(user),
      }
    );
        if(response.ok){
            setrefresh(prev=>!prev)
      alert("uploaded")
        const data = await response.json();
      localStorage.setItem("id",data.id)
    }
     else{ alert("error")}
    }
    catch{
       alert("error")
    }
}
    return<>
    <div>
        <div>
             <h1>e_billing</h1><br/>
             <h2>shop name</h2>
        </div>
        <div>
            customer name:<input type="text" onChange={e=>setcustomername(e.target.value)}></input><br/>
            phone no.    :<input type="number" onChange={e=>setphonenumber(e.target.value)}></input><br/>
            <button onClick={upload}>submit</button>
            <button><Link to="/billing">next</Link></button>
        </div>
        
            
    </div>
    </>
}