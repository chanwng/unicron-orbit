// Exercise the three actual player configurations with the production pose solver.
// Keep this separate from the default whole-model regression to avoid multiplying its cost.
import {spawn} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const check=fileURLToPath(new URL('./greave.mjs',import.meta.url))
const results=await Promise.all(['mono','twin','tri'].map(socket=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[check,'261','1700','Glenoid support'],{
    env:{...process.env,SOCKET:socket},stdio:['ignore','pipe','inherit']
  })
  let output=''
  child.stdout.on('data',chunk=>{output+=chunk})
  child.on('error',reject)
  child.on('exit',code=>resolve({socket,code,output}))
})))
for(const {socket,code,output} of results){
  console.log(socket,code===0?'passed':'failed')
  process.stdout.write(output)
  if(code!==0)process.exitCode=1
}
