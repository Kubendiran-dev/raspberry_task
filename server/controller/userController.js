import Customer from "../model/userModel.js"



export const addCustomer = async(req,res)=>{


    console.log(req.body);
    
    try{

        const data = new Customer(req.body)

        await data.save()

        res.json(data)

    }
    catch(error){

        res.json({message:error.message})

    }

}



export const getCustomers = async(req,res)=>{

     console.log(req.body);

    try{

        const data = await Customer.find()

        res.json(data)

    }
    catch(error){

        res.json({message:error.message})

    }

}



export const getCustomer = async(req,res)=>{

     console.log(req.body);

    try{

        const data = await Customer.findById(req.params.id)

        res.json(data)

    }
    catch(error){

        res.json({message:error.message})

    }

}



export const updateCustomer = async(req,res)=>{

     console.log(req.body);

    try{

        const data = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        res.json(data)

    }
    catch(error){

        res.json({message:error.message})

    }

}



