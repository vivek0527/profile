import { createServer } from 'node:http'
import { readFileSync,statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve,sep,extname } from 'node:path'
import { spawn } from 'node:child_process'
const root=resolve(fileURLToPath(new URL('../out/',import.meta.url)))
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf','.txt':'text/plain','.xml':'application/xml'}
function serve(req,res){
 try{
  const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  let file=resolve(root,'.'+path)
  if(file!==root&&!file.startsWith(root+sep))throw Error()
  if(statSync(file).isDirectory())file=resolve(file,'index.html')
  const data=readFileSync(file)
  res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream')
  res.end(data)
 }catch{res.writeHead(404);res.end()}
}
const app=createServer(serve)
let port=3000
app.on('error',err=>{
 if(err.code==='EADDRINUSE'&&port<3010){app.listen(++port,'127.0.0.1');return}
 console.error(err.message)
 process.exitCode=1
})
app.on('listening',async()=>{
 const url='http://127.0.0.1:'+port+'/'
 for(const path of ['','projects/digital-campus/']){
 const response=await fetch(url+path)
 if(!response.ok||!(await response.text()).includes('Vivek Kumar Yadav'))throw Error('Run the production build first')
 }
 console.log('Portfolio ready at',url)
 if(process.argv.includes('--check')){app.close();return}
 if(process.argv.includes('--open'))spawn('explorer.exe',[url],{windowsHide:true})
})
app.listen(port,'127.0.0.1')
