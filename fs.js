const fs = require('fs')

// reading  it will take 3 arguments (file name , encoder , function)

// fs.readFile("Notes.txt" , "utf-8" , (err , data)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log(data);
// })


// createing file
// fs.writeFile("createdfilebynode.txt" , "utf-8" , (err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("file created successfully");
// })


// fs.writeFile("createdfilebynode.txt" , "my name is jayaprakash" , (err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("written sucdessfully");
//     }
// })



// changing file name'

// fs.rename("Notes.txt" , "Notes.js",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("renamed successfully");
//     }
// })


// fs.rename("Notes.js" , "Notes.txt",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("renamed successfully");
//     }
// })


// deleting file
// fs.unlink("createdfilebynode.txt" ,(err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("deleted succesuffully");
//     }
// })