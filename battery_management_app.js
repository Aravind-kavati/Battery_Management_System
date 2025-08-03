const express=require('express')
const app=express();
const {initializeDB}=require('./models/db');
app.use(express.json());

initializeDB(app);
const {BatteryRouter}=require('./Router/BatteryRouter');
app.use('/api/battery/',BatteryRouter)
module.exports=app;
