const HASH = `
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec2 fromTop(){vec2 p=gl_FragCoord.xy/uDensity;return vec2(p.x,uRes.y-p.y);}
`

/** The skyline, broken into blocks of three sizes. Near the pointer the blocks shrink until the picture is sharp. */
export const cityFrag = `
uniform sampler2D uImage,uTrail;uniform float uIntro,uCell;${HASH}
vec3 city(vec2 px){
  float aspect=1.6,view=uRes.x/uRes.y;
  vec2 uv=px/uRes;
  if(view>aspect)uv.y=1.-(1.-uv.y)*aspect/view;else uv.x=.5+(uv.x-.5)*view/aspect;
  return texture2D(uImage,uv).rgb;
}
// Averages a block, so towers keep their shape however coarse the blocks are.
vec3 blockColor(vec2 px,float size){
  vec2 o=floor(px/size)*size;vec3 sum=vec3(0.);
  for(int x=0;x<3;x++)for(int y=0;y<3;y++)sum+=city(o+(vec2(float(x),float(y))+.5)/3.*size);
  return sum/9.;
}
void main(){
  vec2 px=fromTop();
  float heat=texture2D(uTrail,(floor(px/uCell)+.5)*uCell/uRes).r;
  vec2 block=floor(px/(uCell*2.));
  float seed=hash(block);
  float pick=hash(block+floor(uTime*.22+seed*9.));
  float size=pick<.16?uCell*2.:pick<.58?uCell:uCell*.5;
  if(pick>.8)size=2.;
  if(uIntro<1.&&seed>uIntro*1.4-.2)size=uCell*4.;
  if(heat>.12)size=max(1.5,uCell*(.45-heat));
  vec3 color=blockColor(px,size);
  float level=mix(.92,1.2,smoothstep(uCell*2.,2.,size))*mix(.78,1.18,hash(block+7.));
  color*=mix(level,1.5,smoothstep(.1,.5,heat));
  color+=step(.12,heat)*vec3(.035,.075,.08);
  color+=step(.62,heat)*vec3(.12,.34,.2);
  color*=smoothstep(0.,.5,uIntro*1.6-seed*.6);
  color*=.74+.26*step(1.5,mod(px.x,4.));
  color=mix(color,vec3(.024,.071,.09),smoothstep(.8,1.,px.y/uRes.y));
  gl_FragColor=vec4(color,1.);
}`

/** A band of light sweeping down a field of dots. */
export const scanFrag = `
uniform float uBand,uPower,uRed;${HASH}
void main(){
  vec2 px=fromTop(),uv=px/uRes;
  float x=(uv.x-.5)*2.,y=uv.y-uBand-x*x*.035;
  float thin=exp(-pow(y/.045,2.)),wide=exp(-pow(y/.2,2.));
  float side=exp(-x*x*2.6);
  float light=mix(thin*.8+wide*.12,wide*.55,uRed)*side*uPower;
  vec2 cell=fract(vec2(px.x+px.y*uRed*.35,px.y)/5.)-.5;
  float dots=smoothstep(.45,.15,length(cell));
  float grain=mix(.7,1.,noise(px*.05+uTime));
  vec3 tint=mix(vec3(.5,.86,.68),vec3(.95,.06,.1),uRed);
  vec3 color=vec3(.024,.071,.09)+tint*light*(.25+.75*dots)*grain;
  color+=uRed*dots*vec3(.02,.045,.05)*uPower;
  gl_FragColor=vec4(color,1.);
}`

/** The portrait in the site's greens. It resolves from blocks as you scroll, and shows true colour under the pointer. */
export const portraitFrag = `
uniform sampler2D uImage,uTrail;uniform float uReveal;${HASH}
void main(){
  vec2 px=fromTop();float cell=uRes.x/21.;
  vec2 block=floor(px/cell);float seed=hash(block);
  float sharp=smoothstep(seed*.7,seed*.7+.3,uReveal);
  float heat=texture2D(uTrail,px/uRes).r;
  float size=mix(cell,max(1.,cell*.06),sharp);
  if(sharp>=1.||heat>.3)size=1.;
  vec2 uv=(floor(px/size)+.5)*size/uRes;
  uv.y=.04+uv.y*uRes.y/uRes.x/1.072; // the photo is a little taller than its frame
  if(heat<.3)uv.x+=(mod(px.x,7.)/7.-.5)*.008;
  vec3 photo=texture2D(uImage,uv).rgb;
  float l=smoothstep(.02,.88,dot(photo,vec3(.3,.59,.11)));
  vec3 duo=l<.5?mix(vec3(.03,.09,.1),vec3(.17,.58,.36),l*2.):mix(vec3(.17,.58,.36),vec3(.84,1.,.9),l*2.-1.);
  vec3 color=mix(duo,photo,step(.3,heat));
  vec2 edge=min(block,vec2(21.,floor(uRes.y/cell))-1.-block);
  float e=min(edge.x,edge.y);
  float keep=step(hash(block+3.),e<.5?.35:e<1.5?.7:1.);
  keep*=step(seed*.8,uReveal*1.8);
  gl_FragColor=vec4(color,1.)*keep;
}`

/** Out-of-focus colour that breaks into pixel steps at the right-hand end. */
export const barFrag = `
uniform vec3 uFrom,uTo;uniform float uSeed;${HASH}
void main(){
  vec2 px=fromTop();float edge=uRes.x*.74+noise(vec2(px.y*.02,uSeed))*60.;
  float stepped=step(edge,px.x);
  vec2 q=mix(px,(floor(px/18.)+.5)*18.,stepped);
  vec2 p=vec2(q.x/uRes.x*3.2,q.y/uRes.y*.7);
  float t=uTime*.12+uSeed*7.;
  float a=noise(p*1.3+vec2(t,uSeed)),b=noise(p*1.7+vec2(-t*.7,uSeed+4.));
  vec3 base=vec3(.045,.03,.05);
  vec3 color=base+uFrom*smoothstep(.4,.95,a)*.95+uTo*smoothstep(.5,1.,b)*.9;
  color=mix(color,color*.45,stepped*step(.5,hash(floor(px/18.)+uSeed)));
  gl_FragColor=vec4(color,1.);
}`

/** The footer: bright green sinking into dark green through a dithered, slowly moving edge. */
export const footerFrag = `
${HASH}
float bayer(vec2 p){vec2 a=mod(floor(p),4.);float x=a.x,y=a.y;
  float v=mod(x,2.)*8.+mod(y,2.)*4.+mod(floor(x/2.),2.)*2.+mod(floor(y/2.),2.);return v/16.;}
void main(){
  vec2 px=fromTop();float cell=9.;vec2 c=floor(px/cell);
  float y=c.y*cell/uRes.y;
  float wave=noise(vec2(c.x*.045,uTime*.12))*.3+noise(vec2(c.x*.13+9.,c.y*.05-uTime*.2))*.16;
  float t=clamp((y+wave-1.02)*2.2,0.,1.);
  vec3 color=mix(vec3(.37,1.,.53),vec3(.3,.86,.46),smoothstep(.1,.8,y));
  color=mix(color,vec3(.12,.46,.28),step(bayer(c)+.03,t));
  gl_FragColor=vec4(color,1.);
}`
