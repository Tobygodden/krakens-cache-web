// Draw from the tip back towards the creature, layering ink, skin and suckers.
async function strike(){
 if(reduced)return
 const canvas=$('arm'),ctx=canvas.getContext('2d')
 let start,snapped=false
 await new Promise(resolve=>{
 function frame(now){
 start??=now
 const t=(now-start)/1000
 const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
 }
 ctx.setTransform(d,0,0,d,0,0)
 ctx.clearRect(0,0,w,h)
 if(t>=1.45){resolve();return}
 const target=$('links').getBoundingClientRect(),x=target.left+target.width/2,y=target.top+target.height/2
 const s=Math.min(w,h)/800
 const ease=a=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,a)))
 const p=ease(t/.59)-ease((t-.78)/.67)
 const hit=ease((t-.57)/.12)-ease((t-.69)/.28)
 const tipX=w+95*s+(x-w-95*s)*p,tipY=h*.48+(y-h*.48)*p-44*s*hit
 function dot(a,b,r,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.fill()
 }
 const spine=[]
 for(let j=0;j<=150;j++){
 const u=j/150
 const a=tipX+(w+90*s-tipX)*u-54*s*p*Math.sin(9*u)*(1-u)**4
 const b=tipY+(h*.46-tipY)*u+70*s*p*Math.sin(7*u)*(1-u)-95*s*p*Math.sin(13*u)*(1-u)**5
 spine.push([a,b,s*(4+50*u**.8)])
 }
 for(const [offset,width,color] of [[0,1,'#180c29'],[0,.91,'#9e3220'],[-.17,.74,'#ff9418'],[-.36,.5,'#ffdc46'],[-.63,.13,'#fff6b1']]){
 for(const [a,b,r] of spine)dot(a,b+r*offset,r*width,color)
 }
 for(let j=7;j<150;j+=Math.ceil(3+j*.05)){
 const [a,b,r]=spine[j]
 dot(a,b+r*.49,r*.31,'#51122c');dot(a,b+r*.46,r*.25,'#ffdc70');dot(a,b+r*.46,r*.13,'#ba4218')
 }
 if(t>=.59){
 if(!snapped){
 snapped=true
 ;[...$('links').children].forEach((el,i)=>el.animate([
 {transform:'none'},{transform:'translate('+((i-4.5)*13)+'px,'+(-30-i%3*18)+'px) rotate(120deg)',offset:.43},
 {transform:'translate('+((i-4.5)*23)+'px,90px) rotate(320deg)',opacity:0}
 ],{duration:580,fill:'forwards'}))
 }
 const q=(t-.59)/.8
 if(q<1)for(let j=0;j<52;j++){
 const a=j*2.4,v=(55+j%9*19)*s*q
 dot(x+v*Math.cos(a),y+v*Math.sin(a)+90*s*q*q,(2+j%5)*s*(1-q),j%2?'#ffcb32':'#aaffff')
 }
 }
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 })
}
