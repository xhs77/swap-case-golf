// Swap ASCII case in place; non-letters (UTF-8, BOM) pass through.
// XOR 32 flips A<->a .. Z<->z and touches nothing else.
const fs=require("fs"),n=fs.readdirSync("/input").find(x=>x.endsWith(".in")),d=fs.readFileSync("/input/"+n);
for(let i=0;i<d.length;i++){const b=d[i];if((b>64&&b<91)||(b>96&&b<123))d[i]=b^32}
fs.mkdirSync("/output",{recursive:true}); // .in -> .out, same stem
fs.writeFileSync("/output/"+n.replace(/\.in$/,".out"),d);
