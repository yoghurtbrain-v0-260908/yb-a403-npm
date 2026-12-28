const http=require("http"),fs=require("fs");let m="(package missing)",e="";try{m=require("@yba403/priv").marker}catch(x){e=x.code||String(x)}
http.createServer((q,r)=>r.end("yb-a403 npm app. private package says: "+m+" "+e+" folder: "+(fs.existsSync("node_modules/@yba403")?"yes":"no")+"\n")).listen(process.env.PORT||3000,"0.0.0.0")
