const http = require('http');


http.createServer((req, resp) => {
    resp.write('this is sudipta');
    resp.end('end');
}).listen(4800);

// const arg=process.argv;
// const port=arg[2];
// http.createServer((req, resp)=>{
// resp.write('this is Ayansh');
// resp.end('end');
// }).listen(port);