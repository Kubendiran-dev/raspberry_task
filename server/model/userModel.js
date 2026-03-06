import mongoose from "mongoose"

const customerSchema = new mongoose.Schema({

    cusName:{
        type:String
    },

    emailId:{
        type:String
    },

    phNo:{
        type:String
    },

    city:{
        type:String
    },

    model:{
        type:String
    },

    rate:{
        type:Number
    }

})

export default mongoose.model("Customer",customerSchema)


//POST: http://localhost:5000/api/customer/add


//GET:  http://localhost:5000/api/customer/list


//GET:  http://localhost:5000/api/customer/single/:id



//PUT:  http://localhost:5000/api/customer/update/:id


