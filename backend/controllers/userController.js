const userModel = require("../Model/userModel");



const findAll= async (req , res)=>{
const data = await userModel.findAll();
return res.json(data);

}

const createUser = async (req, res) => {
  try {
    const { fullname, mobile, email, password, country } = req.body;

    // Validation
    if (!fullname || fullname.length < 3) {
      return res.status(400).json({ error: "Invalid full name" });
    }

    // Prepare data
    const newObject = { fullname, mobile, email, password, country };

    // Insert into DB
    const result = await userModel.create(newObject);

    // Send response
    return res.status(201).json(result);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};


module.exports={findAll , createUser};