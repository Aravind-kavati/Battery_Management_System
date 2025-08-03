const express=require('express')
const BatteryRouter=express.Router();
const {createBatterydetails,getBatteydetailsById,getBatteydetailsByIdAndField,getAllData}=require('../controllers/batteryControllers')


BatteryRouter.post('/data',createBatterydetails)
BatteryRouter.get('/:id',getBatteydetailsById)

BatteryRouter.get('/:id/:field',getBatteydetailsByIdAndField)

BatteryRouter.get('/getalldata',getAllData);


// BatteryRouter.get('/api/battery/:id/:field',getBatteryInfoBetweenDates)

module.exports={BatteryRouter};
