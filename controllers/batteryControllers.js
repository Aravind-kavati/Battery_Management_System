


const {app} = require('../battery_management_app');
const {getDB}=require('../models/db')
let db=getDB();
const createBatterydetails=async(request,response)=>{
    const db=getDB();
    const {battery_id,current,voltage,temperature}=request.body;
    const date=new Date();
    const newtime=date.toISOString();
    try{
         await db.run(    
        `
         INSERT INTO battery_data
          (battery_id,current,voltage,temperature,time)
          VALUES(${battery_id},${current},${voltage},${temperature},'${newtime}');
          `
       
    );
    response.status(200).json({
        "status":"Sucess",
        "message":"User has been created",
    })
    }
    catch(e){
        response.status(404).json({
            "status":"Failure",
            "message":e.message
        })
    }
   

}

const getBatteydetailsById=async(request,response)=>{
    try{
    const db=getDB();
    let {id}=request.params;
    console.log(id);
    let userData=await db.get(`SELECT * FROM battery_data WHERE battery_id=${id}`);
    console.log(userData)
    response.status(200).json({
        "status":"Success",
        "message":userData
    })
    
    }
    catch(e){
        response.status(404).json({
            "status":"Failure",
            "message":e.message
        })

    }
}
const getBatteydetailsByIdAndField=async(request,response)=>{
    
    let {id,field}=request.params;
    try{
    const db=getDB();
    let data=await db.all(`SELECT ${field} FROM battery_data WHERE battery_id=${id}`);
    response.status(200).json({
        "status":"Success",
        "message":data
    })
    }
    catch(e){
        response.status(400).json({
            "status":"Success",
            "message":e.message
        })
    }
}
const getAllData=async(request,response)=>{
    try{
    const db=getDB();
    let data=await db.all(`SELECT * FROM battery_data;`);
    response.send(data);
    }
    catch(e){
        response.status(404).json({
            message:"Failed to get data",
            error:e.message
        })
    }
}

// const getBatteryInfoBetweenDates = async (request, response) => {
//     const db = getDB();
//     const { id, field } = request.params;
//     const { start, end } = request.query;

//     if (!start || !end) {
//         return response.status(400).json({
//             status: "Failure",
//             message: "Both 'start' and 'end' query parameters are required",
//         });
//     }

//     try {
//         const query = `SELECT ${field} FROM battery_data WHERE battery_id=${id} AND time BETWEEN '${start}' AND '${end}'`;
//         const data = await db.all(query);
//         response.status(200).json({
//             status: "Success",
//             message: data,
//         });
//     } catch (e) {
//         response.status(400).json({
//             status: "Failure",
//             message: e.message,
//         });
//     }
// };

module.exports={createBatterydetails,getBatteydetailsById,getBatteydetailsByIdAndField,getAllData}