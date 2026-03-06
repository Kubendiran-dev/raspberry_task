import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Home = () => {

  const [data, setData] = useState([])

  const navigate = useNavigate()

  useEffect(() => {

    axios.get("http://localhost:5000/api/customer/list")
      .then(res => setData(res.data))

  }, [])


  return (

    <div>

      <h2>Customer List</h2>

      <button onClick={() => navigate("/edit/new")}>
        Add Customer
      </button>

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Model</th>
            <th>City</th>
            <th>Edit</th>
          </tr>
        </thead>

        <tbody>

          {
            data.map((item) => (

              <tr key={item._id}>

                <td>{item.cusName}</td>
                <td>{item.emailId}</td>
                <td>{item.phNo}</td>
                <td>{item.model}</td>
                <td>{item.city}</td>

                <td>
                  <button onClick={() => navigate(`/edit/${item._id}`)}>
                    Edit
                  </button>
                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>

  )

}

export default Home