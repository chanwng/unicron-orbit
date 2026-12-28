import {spawn} from 'node:child_process'
import {availableParallelism} from 'node:os'
import {fileURLToPath} from 'node:url'

// Keep the full pose and triangle checks, dividing only the frame interval.
// All workers use the same F261 joint reference.
const workers=Math.min(6,availableParallelism())
const solver=fileURLToPath(new URL('./greave.mjs',import.meta.url))
await Promise.all(Array.from({length:workers},(_,i)=>{
  const start=261+Math.floor(1440*i/workers)
  const end=260+Math.floor(1440*(i+1)/workers)
  return new Promise((resolve,reject)=>{
    const child=spawn(process.execPath,[solver,start,end],{stdio:'inherit'})
    child.on('error',reject)
    child.on('exit',code=>{
      console.log('F'+start+'–'+end,code===0?'passed':'failed')
      if(code!==0)process.exitCode=1
      resolve()
    })
  })
}))
