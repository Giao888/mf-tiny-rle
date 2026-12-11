let f=require("fs"),i=f.readdirSync("/input")[0]
f.writeFileSync("/output/"+i.slice(0,-2)+"out",f.readFileSync("/input/"+i,"utf8").replace(/\d+\n|([A-Z])\1*/g,(m,c)=>c?m.length+c:""))