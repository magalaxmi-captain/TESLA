const fs=require('fs'),vm=require('vm');
const [threeDir,sourceDir,outputDir]=process.argv.slice(2);
if(!outputDir)throw new Error('Usage: node convert-humans.cjs THREE_PACKAGE_DIR EXTRACTED_FBX_DIR OUTPUT_DIR');
const THREE=require(threeDir+'/build/three.js');global.THREE=THREE;global.fflate=require(threeDir+'/examples/js/libs/fflate.min.js');
global.window=global;global.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(x=>{this.result=x;if(this.onloadend)this.onloadend();});}readAsDataURL(b){b.arrayBuffer().then(x=>{this.result='data:application/octet-stream;base64,'+Buffer.from(x).toString('base64');if(this.onloadend)this.onloadend();});}};
THREE.TextureLoader.prototype.load=function(url){const t=new THREE.Texture();t.name=url;return t;};
vm.runInThisContext(fs.readFileSync(threeDir+'/examples/js/loaders/FBXLoader.js','utf8'));
vm.runInThisContext(fs.readFileSync(threeDir+'/examples/js/exporters/GLTFExporter.js','utf8'));
(async()=>{for(const name of ['nathan','sophia']){
const path=sourceDir+'/rp_'+name+'_animated_003_'+(name==='nathan'?'walking':'idling')+'.fbx';
const b=fs.readFileSync(path);const model=new THREE.FBXLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
if(name==='nathan'){
 const clip=THREE.AnimationUtils.subclip(model.animations[0],'Walk',2,68,30);
 for(const tr of clip.tracks)if(tr.name.endsWith('_root.position'))for(let i=0;i<tr.values.length;i+=3){tr.values[i]=0;tr.values[i+2]=0;}
 model.animations=[clip];
}
let vertices=0,triangles=0,skins=0;model.traverse(o=>{if(o.isMesh){vertices+=o.geometry.attributes.position.count;triangles+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;if(o.isSkinnedMesh)skins++;o.material=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.8,metalness:0});}});
model.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3());
console.log(JSON.stringify({name,vertices,triangles,skins,size:size.toArray(),min:box.min.toArray(),clips:model.animations.map(a=>({name:a.name,duration:a.duration,tracks:a.tracks.length}))}));
await new Promise((resolve,reject)=>new THREE.GLTFExporter().parse(model,data=>{fs.writeFileSync(outputDir+'/'+name+'.glb',Buffer.from(data));resolve();},{binary:true,animations:model.animations,onlyVisible:false}));
}})().catch(e=>{console.error(e);process.exit(1)});
