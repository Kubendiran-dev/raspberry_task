import { useState, useEffect } from "react"
import axios from "axios"
import { useParams, useNavigate } from "react-router-dom"

const Edit = () => {



  
  const { id } = useParams()

  const navigate = useNavigate()

  const [form, setForm] = useState({

    cusName: "",
    emailId: "",
    phNo: "",
    city: "",
    model: "",
    rate: ""

  })


  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }


  useEffect(() => {

    if (id !== "new") {

      axios.get(`http://localhost:5000/api/customer/single/${id}`)
        .then(res => setForm(res.data))

    }

  }, [])


  const handleSubmit = () => {

    if (id === "new") {

      axios.post("http://localhost:5000/api/customer/add", form)

    } else {

      axios.put(`http://localhost:5000/api/customer/update/${id}`, form)

    }

    navigate("/")

  }


  return (

    <div>

      <h2>Edit Customer</h2>

      <input
        name="cusName"
        value={form.cusName}
        onChange={handleChange}
        placeholder="Customer Name"
      />

      <br />

      <input
        name="emailId"
        value={form.emailId}
        onChange={handleChange}
        placeholder="Email"
      />

      <br />

      <input
        name="phNo"
        value={form.phNo}
        onChange={handleChange}
        placeholder="Phone"
      />

      <br />

      <input
        name="city"
        value={form.city}
        onChange={handleChange}
        placeholder="City"
      />

      <br />

      <input
        name="model"
        value={form.model}
        onChange={handleChange}
        placeholder="Model"
      />

      <br />

      <input
        name="rate"
        value={form.rate}
        onChange={handleChange}
        placeholder="Rate"
      />

      <br />

      <button onClick={handleSubmit}>
        Save
      </button>

    </div>

  )

}

export default Edit