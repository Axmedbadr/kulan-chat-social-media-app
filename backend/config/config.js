const dotenv = require("dotenv");

dotenv.config();


const _port =process.env.PORT;
const dburl =process.env.DP_URL;
const dbname= process.env.DB_NAME;

module.exports={_port, dburl,dbname}

