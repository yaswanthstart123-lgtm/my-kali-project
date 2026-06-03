const express =require('express');
const dotenv =require('dotenv');
// load the  env files get the info 
dotenv.config();
const app =express();
const PORT= process.env.PORT ||3000;
// incomes json requst
app.use(express.json());
// route check 
 app.get('/health',(req , res)=>{
    res.status(200).json({
       status: 'ok',
       environement: process.env.NODE_ENV,
       uptime: process.uptime()
   });
});
app.listen(PORT,() =>{
    console.log(`secureHub running on port ${PORT}`);
 }); 

