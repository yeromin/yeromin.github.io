function unpack(data){
 const n=new DataView(data.buffer).getUint32(12,true),json=JSON.parse(new TextDecoder().decode(data.slice(20,20+n)))
 return [Uint32Array,Float32Array,Uint8Array].map((T,i)=>{const v=json.bufferViews[i];return new T(data.buffer,28+n+(v.byteOffset||0),v.byteLength/T.BYTES_PER_ELEMENT)})
}
function render([faces,v,col],w,h,a,b,zoom){
 const pix=new Uint8ClampedArray(w*h*4),depth=new Float32Array(w*h).fill(-1),s=Math.min(w,h)*9.2*zoom,A=Math.cos(a),B=Math.sin(a),C=Math.cos(b),D=Math.sin(b),xyz=new Float32Array(v.length)
 for(let i=0;i<v.length;i+=3){
 let x=v[i]+.004,y=v[i+1]-.001,z=v[i+2]+.005,r=A*z-B*x
 xyz[i]=w/2+s*(A*x+B*z);xyz[i+1]=h/2-s*(C*y+D*r);xyz[i+2]=C*r-D*y}
 const lut=Array.from({length:256},(_,i)=>255*(i/255)**(1/2.2))
 for(let i=0;i<faces.length;i+=3){
 let u=faces[i]*3,j=faces[i+1]*3,k=faces[i+2]*3,x=xyz[u],y=xyz[u+1],xx=xyz[j],yy=xyz[j+1],X=xyz[k],Y=xyz[k+1],d=(yy-Y)*(x-X)+(X-xx)*(y-Y)
 if(!d)continue
 let end=Math.min(w-1,Math.max(x,xx,X)),bottom=Math.min(h-1,Math.max(y,yy,Y)),left=Math.max(0,Math.ceil(Math.min(x,xx,X)))
 for(let t=Math.max(0,Math.ceil(Math.min(y,yy,Y)));t<=bottom;t++)for(let l=left;l<=end;l++){
 let f=((yy-Y)*(l-X)+(X-xx)*(t-Y))/d,g=((Y-y)*(l-X)+(x-X)*(t-Y))/d,h1=1-f-g
 if(f<0||g<0||h1<0)continue
 let idx=t*w+l,z=f*xyz[u+2]+g*xyz[j+2]+h1*xyz[k+2]
 if(depth[idx]>=z)continue
 depth[idx]=z
 for(let m=0;m<3;m++)pix[4*idx+m]=f*lut[col[u/3*4+m]]+g*lut[col[j/3*4+m]]+h1*lut[col[k/3*4+m]]
 pix[4*idx+3]=255
 }}
 return pix
}
