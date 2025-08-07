
const fs=require("fs");

console.log("hello")

fs.readFile("./payal.txt",'utf-8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log(data);
});

console.log("world")