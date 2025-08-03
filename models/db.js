const sqlite3=require('sqlite3');
const {open}=require('sqlite');
const path=require('path');

let db=null;
const dbpath=path.join(__dirname,'../battery.db');

const initializeDB=async function (app) {
     
    try{

    db=await open({
        filename:dbpath,
        driver:sqlite3.Database,
    })
    await db.run(
        `CREATE TABLE IF NOT EXISTS battery_data(
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            battery_id text,
            current REAL,
            voltage REAL,
            temperature REAL,
            time TEXT
        )`
    );
    await db.run(`
      CREATE INDEX IF NOT EXISTS idx_battery_time ON battery_data (battery_id, time)
    `);
    app.listen(3000,()=>{
        console.log("Running at port number 3000");
    })
    }
    catch(e){
        console.log(e);
        process.exit(1);
    }
}
let getDB=()=>db;
module.exports={initializeDB,getDB};




