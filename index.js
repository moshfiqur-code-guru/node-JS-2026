// let person = require("./person")
// let lodash = require("lodash")
// const arr = [10,20,340,56];
// console.log(lodash.last(arr))
// person.printMyage();
//
// console.log(__dirname)
// console.log(__filename)
// const fs = require("fs").promises;
//
// // fs.readFile('test.txt','utf8',(error, data)=>{
// //     if(error){
// //         console.error("Error reading file: ", error);
// //         return;
// //     }
// //     console.log("File content: ", data)
// // });
// //
//
// async function readAnyFile(){
//     try{
//         const data = await fs.readFile('test.txt','utf8');
//         console.log(data)
//     }catch (error){
//         console.log(error)
//     }
// }
//
// readAnyFile();
//
// console.log("This is second part");

import fs from "fs/promises";
import person from "./person.js";
// async function createFolder(){
//     await fs.mkdir("./assets/uploads", {recursive: true});
// }
//
// createFolder();

// async function createAFile() {
//     try {
//         console.log("hello");
//         await fs.writeFile("./assets/uploads/hello.txt", "hello node js");
//         //await fs.writeFile("./.prettierrc.json");
//     } catch (error) {
//         console.log(error);
//     }
// }
//
// createAFile();
// const unused = 10;

//console.log(person.age)

import express from "express";
import cors from 'cors'
import {IsAuthenticated} from "./middleware/AuthMiddleware.js";
import logger from "./utils/logger.js"
import dotenv from "dotenv";
dotenv.config()
const app = express();

const PORT = process.env.PORT;

//http://localhost:9090/users
app.use(cors('*'));

const UsersMiddleware = (req, res, next) => {
    console.log("Users fetching");
    next();
}
const UserMiddleware = (req, res, next) => {
    logger.debug("User fetching");
    next();
}
//authentication
//request validation
//request logging
//error handling

//app.use(myMiddleware)
app.set('etag', false);
app.get("/health",(req, res)=>{
    res.status(200).json({message: "Properly working"})
})
app.get("/users",IsAuthenticated,(req, res)=>{
    res.json({
        success: true,
        message: "user fetched successfully",
        users: [
            {id: 1, name: 'Rubel'},
            {id: 2, name: 'Mosfiq'}
        ]
    })
});
app.get("/user",IsAuthenticated,(req, res)=>{
    res.status(200).json({
        success: true,
        message: "user fetched successfully",
        users: [
            {id: 1, name: 'Rubel'},
            {id: 2, name: 'Mosfiq'}
        ]
    })
});

app.listen(PORT, ()=>logger.info("My test server is starting and listening on port: http://localhost:" + PORT))
