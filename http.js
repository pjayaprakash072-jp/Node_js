const http = require('http')

const myserver = http.createServer((request,response)=>{
    response.write("welcome to server")
    response.end()
})

myserver.listen(3000);