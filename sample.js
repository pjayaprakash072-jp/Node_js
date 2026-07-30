console.log("Hello world")
const add = (a,b)=>{
    console.log(a+b);
}
add(5,5)


const os = require('os');
console.log(os.type())
console.log(os.version())
console.log(os.freemem())
console.log(os.cpus())

console.log(__dirname)
console.log(__filename)

const path = require('path');
console.log("direcoty name = "+path.dirname(__filename))
console.log("file name = " +path.basename(__filename))
console.log("extension name = " +path.extname(__filename))


console.log("Every thing as root",path.parse(__filename))
