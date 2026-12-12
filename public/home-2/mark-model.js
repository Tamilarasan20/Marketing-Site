/* The Loraloop mark as an object: a green glass tile carrying the white stroke of the logo, on a stack of green glass
   rings (geometry from favicon.svg, 272 units = 2.6 m). Group, mesh and material names follow
   home-v2/gateway/logo-cutout-model.js, because the same viewer drives both. */
export function createMark(T){
 const root=new T.Group();root.name='Loraloop logo tile';
 const materials={
  metal:new T.MeshPhysicalMaterial({name:'Glazed white porcelain',color:0xffffff,metalness:.05,roughness:.26,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:.9}),
  chrome:new T.MeshStandardMaterial({name:'Polished edge silver',color:0xeaf6ee,metalness:1,roughness:.14}),
  glass:new T.MeshPhysicalMaterial({name:'Green glass',color:0x6fd796,metalness:0,roughness:.055,transmission:.92,thickness:.16,ior:1.48,attenuationColor:new T.Color(0x0c7a35),attenuationDistance:.5,envMapIntensity:1.1,clearcoat:1}),
  face:new T.MeshPhysicalMaterial({name:'Brand green face',color:0x067a30,metalness:0,roughness:.3,envMapIntensity:.55,clearcoat:1,clearcoatRoughness:.08}),
  light:new T.MeshStandardMaterial({name:'Light inlay',color:0xa5f3c0,emissive:0x3ccf74,emissiveIntensity:1.4,metalness:.15,roughness:.23})
 };
 const W=2.6,K=W/272,R=88*K,G=W+.16,GR=R+.08;
 function rounded(w,r){const p=new T.Shape(),x=-w/2,y=-w/2;p.moveTo(x+r,y);p.lineTo(x+w-r,y);p.quadraticCurveTo(x+w,y,x+w,y+r);p.lineTo(x+w,y+w-r);p.quadraticCurveTo(x+w,y+w,x+w-r,y+w);p.lineTo(x+r,y+w);p.quadraticCurveTo(x,y+w,x,y+w-r);p.lineTo(x,y+r);p.quadraticCurveTo(x,y,x+r,y);return p;}
 function slab(shape,depth,bevel){const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:8,steps:1,bevelSize:bevel,bevelThickness:bevel,curveSegments:32});g.translate(0,0,-depth/2);return g;}
 function add(name,geometry,material,z,parent=root){const m=new T.Mesh(geometry,material);m.name=name;m.position.z=z;m.userData.baseZ=z;parent.add(m);return m;}
 // The logo's stroke as an outline: both sides of the path, joined by round caps.
 function stroke(width){
  const v=(x,y)=>new T.Vector2((x-136)*K,(136-y)*K),path=new T.CurvePath();
  path.add(new T.CubicBezierCurve(v(96.865,78.164),v(92.738,86.419),v(47.994,170.05),v(88.356,186.571)));
  path.add(new T.CubicBezierCurve(v(88.356,186.571),v(126.647,202.244),v(184.792,187.877),v(200.392,186.571)));
  const pts=path.getPoints(40),h=width*K/2,left=[],right=[];
  const dir=i=>pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(i-1,0)]).normalize();
  pts.forEach((p,i)=>{const d=dir(i);left.push(new T.Vector2(p.x-d.y*h,p.y+d.x*h));right.push(new T.Vector2(p.x+d.y*h,p.y-d.x*h));});
  const cap=(p,d)=>{const from=Math.atan2(d.x,-d.y),out=[];for(let i=1;i<14;i++)out.push(new T.Vector2(p.x+Math.cos(from-Math.PI*i/14)*h,p.y+Math.sin(from-Math.PI*i/14)*h));return out;};
  const n=pts.length-1;
  return new T.Shape([...left,...cap(pts[n],dir(n)),...right.reverse(),...cap(pts[0],dir(0).negate())]);
 }
 const front=new T.Group();front.name='01 Front logo face';front.position.z=.45;front.userData.baseZ=.45;root.add(front);
 add('Brand face',slab(rounded(W-.06,R-.03),.16,.03),materials.face,0,front);
 add('White stroke',slab(stroke(20),.07,.018),materials.metal,.13,front);
 const pane=rounded(G-.024,GR-.012);pane.holes.push(rounded(W-.24,R-.1));
 const plate=slab(pane,.085,.012),ring=rounded(G+.03,GR+.015);ring.holes.push(rounded(G-.04,GR-.02));
 const trim=slab(ring,.014,.004);
 for(let i=0;i<5;i++){
  const layer=new T.Group();layer.name=`Glass cassette ${i+1}`;layer.position.z=.22-i*.15;layer.userData.baseZ=layer.position.z;root.add(layer);
  add('Jade optical frame',plate,materials.glass,0,layer);
  add('Polished outer rim',trim,materials.chrome,.036,layer);
  for(const side of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.035,.022,.07),materials.light);l.position.set(side*(G/2+.004),-.02,.03);layer.add(l);}
 }
 return {root,materials};
}
