const fs = require("node:fs");
function readFile(fileName){
    fs.readFile(fileName,"utf-8",(err,data)=>{
        if(err){
            console.error("Unable to read file: ",err.message);
            process.exitCode=1;
            return;
        }
        console.log(data);
});
}
module.exports = readFile;