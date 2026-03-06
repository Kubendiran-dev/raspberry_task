import express from "express"
import {
addCustomer,
getCustomers,
getCustomer,
updateCustomer
} from "../controller/userController.js"

const router = express.Router()


router.post("/add",addCustomer)

router.get("/list",getCustomers)

router.get("/single/:id",getCustomer)

router.put("/update/:id",updateCustomer)


export default router

//post: http://localhost://api/customer/add

//get:  http://localhost://api/customer/list


//get:  http://localhost:5000/api/customer/single/:id



//put:  http://localhost:5000/api/customer/update/:id



