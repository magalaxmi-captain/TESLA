const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('dist/index.html','utf8');const code=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(x=>x.includes('three.min.js'));
const ctx={console,ArrayBuffer,Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array,Int32Array,Float32Array,Float64Array,DataView,TextDecoder,TextEncoder,URL,Blob,atob,ProgressEvent:class{}};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);vm.runInContext(fs.readFileSync('dist/vendor/GLTFLoader.js','utf8'),ctx);vm.runInContext(fs.readFileSync('dist/vendor/SkeletonUtils.js','utf8'),ctx);
(async()=>{const results=[];for(const name of ['nathan','sophia']){
 const b=fs.readFileSync('dist/assets/humans/'+name+'.glb'),T=ctx.THREE;
 const asset=await new Promise((res,rej)=>new T.GLTFLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'',res,rej));
 assert(asset.animations.length>0);const clone=T.SkeletonUtils.clone(asset.scene);let mesh,orig;clone.traverse(o=>{if(o.isSkinnedMesh)mesh=o});asset.scene.traverse(o=>{if(o.isSkinnedMesh)orig=o});assert(mesh&&mesh.skeleton.bones[0]!==orig.skeleton.bones[0]);
 const wrapper=new T.Group();wrapper.scale.setScalar(.01);if(name==='sophia')clone.rotation.x=-Math.PI/2;wrapper.add(clone);
 const mixer=new T.AnimationMixer(clone);mixer.clipAction(asset.animations[0]).play();let previous=null,changed=false;
 for(const time of [.2,.5,1]){
  mixer.setTime(time);wrapper.updateMatrixWorld(true);mesh.skeleton.update();const box=new T.Box3();
  for(let i=0;i<mesh.geometry.attributes.position.count;i+=7){const v=new T.Vector3().fromBufferAttribute(mesh.geometry.attributes.position,i);mesh.boneTransform(i,v).applyMatrix4(mesh.matrixWorld);assert(Number.isFinite(v.x+v.y+v.z));box.expandByPoint(v);}
  const size=box.getSize(new T.Vector3());assert(size.y>1.5&&size.y<2.1);assert(size.x<1.2);const center=box.getCenter(new T.Vector3());assert(Math.abs(center.z)<.8);if(previous&&Math.abs(size.x-previous)>.00001)changed=true;previous=size.x;
 }
 assert(changed);for(const kind of ['dif','norm'])assert(fs.statSync('dist/assets/humans/'+name+'-'+kind+'.jpg').size>10000);
 results.push({name,status:'PASS',triangles:mesh.geometry.attributes.position.count/3,animationSeconds:asset.animations[0].duration,checks:['skin clone independence','finite animated vertices','upright human scale','no forward root drift','animation changes pose','diffuse and normal textures present']});
}console.log(JSON.stringify({passed:results.length,results},null,2));})().catch(e=>{console.error(e);process.exitCode=1});
