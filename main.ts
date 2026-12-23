import f from"fs";
let n=f.readdirSync("/input")[0],s=(f.readFileSync("/input/"+n)+"").match(/.+/g).map(x=>[x.split("\t")[1].replace(/\d+/g,m=>m.padStart(99,0)),x]);s.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]);f.writeFileSync("/output/"+n.slice(0,-2)+"out",s.map(x=>x[1]).join("\n")+"\n")
