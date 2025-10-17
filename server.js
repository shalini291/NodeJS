//PATH CODE 

const path = require('path');

//console.log(path.dirname(__dirname));
//console.log(path.basename(__filename));
//console.log(path.extname(__filename));
//console.log(path.parse(__filename));
//console.log(path.join(__dirname,'shalzz','hel.html'));
//console.log(path.resolve(__dirname,'test','hello.html'));


//Fs module code 

const fs = require('fs');

fs.writeFileSync('hello.txt','HELLO WORLD!');
fs.appendFileSync('hello.txt','\nHELLO AGAIN!');

//const data = fs.readFileSync('Hello.txt','utf-8');
//console.log(data);

// fs.rename('hello.txt','shalzz.txt',(err)=>{
//     if(err) throw err;
//     console.log('File Renamed!');
// });
//console.log(data);

//Delete file
// fs.unlink('Shalzz.txt',(err)=>{
//     if(err) throw err;
//     console.log('file deleted!');
// });

//fs.readFile('shalzz.txt','utf8',(err,data)=>{
    //if(err) throw err;
    //console.log(data);
//})


