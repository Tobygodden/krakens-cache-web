const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
class Element {
 style={setProperty(){}};children=[]
 getBoundingClientRect(){return {left:400,width:100,top:100,height:20}}
 getContext(){return new Proxy({},{get:(o,k)=>()=>{}})}
 append(e){this.children.push(e)}
 replaceChildren(){this.children=[]}
 set innerHTML(s){this.children=s.split('<b ').slice(1).map(()=>new Element)}
 animate(){return {finished:Promise.resolve()}}
}
const ids={}
let time=0
const ctx={innerWidth:900,innerHeight:700,devicePixelRatio:1,requestAnimationFrame:fn=>fn(time+=32),matchMedia:()=>({matches:false}),setTimeout:fn=>fn(),document:{getElementById:id=>ids[id]??=new Element,createElement:()=>new Element,querySelector:()=>new Element}}
vm.runInNewContext(fs.readFileSync('Golden-Kraken.html','utf8').split('<script>')[1].split('</script>')[0],ctx)
async function test(){
 assert.equal(ids.grid.children.length,25)
 for(let i=0;i<2;i++){
 const run=ids.play.onclick()
 assert.equal(ids.grid.children.length,25)
 await run
 assert.equal(ids.grid.children.length,49)
 assert.equal(ids.depth.textContent,"7×7  /  ×3")
 assert.equal(ids.play.disabled,false)
 }
 console.log('Two fixture cycles passed in simulated DOM')
}
test()
