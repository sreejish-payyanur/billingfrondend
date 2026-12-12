import { useEffect,useState } from "react"

 function Invoice(){


  const [user,SetUser]=useState([])
   const getuser=async()=>{
       let res=await fetch(`http://localhost:6089/user/`)
       let  data=await res.json()
        SetUser(data)
    }    
    useEffect(()=>{getuser()},[])

    const [product,Setproduct]=useState([])
   const getproduct=async()=>{
       let res=await fetch(`http://localhost:6089/product`)
       let  data=await res.json()
        Setproduct(data)
    }    
    useEffect(()=>{getproduct()},[])

    const [uid, Setuid] = useState()
    const [pid,Setpid]=useState()

    console.log("customer",uid)
    console.log("prduct",pid)

const addToList = () => {
    let list = JSON.parse(localStorage.getItem("items")) || [];

    let new_list = [pid, ...list];

    localStorage.setItem("items", JSON.stringify(new_list));
};

const orderupload=async()=>{

    let data={
  "customer_id": uid,
  "order_id": JSON.parse(localStorage.getItem("items")) || []

}


  try {
        const response = await fetch("http://localhost:6089/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        

        console.log(result.orders)

        localStorage.setItem("latest_order_id",result.orders._id)

        if (response.ok) {
            console.log("Order added successfully", result);
            localStorage.removeItem("items")
            
        } else {
            console.log("Error:", result);
        }

    } catch (error) {
        console.error("Request failed:", error);
    }

}
const [order,Setorder]=useState([])
   const getorder=async()=>{
       let res=await fetch(`http://localhost:6089/order`)
       let  data=await res.json()
        Setorder(data["orders"])
    }    
    useEffect(()=>{getorder()},[])
    return<>
    <div>
        <h1>invoice</h1>
        choose  costomer:<select onChange={e=>Setuid(e.target.value)}>      
       {user.map((items)=>( <option value={items._id}>{items?.customer_name}-{items?.phone_number} </option>))}    
             </select>
        select items:<select onChange={e=>Setpid(e.target.value)}>
            {product.map((items)=>( <option value={items?._id}>{items?.items}_{items?.price} </option>))} 
        </select>
       
        <button onClick={addToList}>ADD</button>


        <button
        onClick={orderupload}
        >SUBMIT</button>
        {/* <div>
            {order.map((items)=>(<h3>{items?.customer_id?.customer_name}-{items?.customer_id?.phone_number}</h3>))}
        </div> */}

     <table border="1" cellPadding="10" cellSpacing="0">
    <thead>
        <tr>
            <th>Sl No</th>
            <th>Customer Name</th>
            <th>Phone Number</th>
            <th>Items</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
        </tr>
    </thead>

    <tbody>
        {order.map((order, index) => (
            order.order_id.map((item, i) => (
                <tr key={`${order._id}-${i}`}>
                    {i === 0 && (
                        <>
                            <td rowSpan={order.order_id.length}>
                                {index + 1}
                            </td>

                            <td rowSpan={order.order_id.length}>
                                {order.customer_id?.customer_name}
                            </td>

                            <td rowSpan={order.order_id.length}>
                                {order.customer_id?.phone_number}
                            </td>
                        </>
                    )}

                    <td>{item.items}</td>
                    <td>{item.price}</td>
                    <td>{item.qty}</td>
                    <td>{item.price * item.qty}</td>
                </tr>
            ))
        ))}
    </tbody>
</table>
    </div>
    </>
}
export default Invoice