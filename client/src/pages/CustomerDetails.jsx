import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

const CustomerDetails = () => {

const { id } = useParams()

const [data,setData] = useState({})

useEffect(()=>{

axios.get(`http://localhost:5000/api/customer/single/${id}`)
.then(res => setData(res.data))

},[])

return(

<div>

<h2>Customer Details</h2>

<p>Name : {data.cusName}</p>
<p>Phone : {data.phNo}</p>
<p>Model : {data.model}</p>
<p>Rate : {data.rate}</p>

</div>

)

}

export default CustomerDetails