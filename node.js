//questionn 1

const os=require("os");

console.log(process.cwd());
console.log(__filename);
console.log(os.platform());
console.log(process.pid);

//question 2

let users ={
    message:"hello json"
    
}
const http=require('http');

 const server= http.createServer((req,res)=>{
    //question 3
      console.log(`${req.method} ${req.url}`);

    if(req.url=="/"){
        console.log("its started")
        res.end("welcome to node server")
    }
    else if(req.url=="/time"){
        res.end(new Date().toString());
    }
     else if(req.url=="/json"){
       res.end(users.message)
    }
    else{
        res.end(" 404 not found")
    }
})

server.listen(3000,()=>{
   console.log("server running on port 3000")
})

//http://localhost:3000/
//http://localhost:3000/time
//http://localhost:3000/json
//http://localhost:3000/abc


//question 4


const calculator=require("./calculator");
const readline =require("readline");
const r=readline.createInterface({
input:process.stdin,
output:process.stdout
});
r.question("enter first number",(a1)=>{
    r.question("enter second number",(b1)=>{
   
 const a=Number(a1);
 const b=Number(b1);

 console.log(calculator.add(a,b));
 console.log(calculator.subtract(a,b));
 console.log(calculator.multiply(a,b));
      r.close();
    });
});