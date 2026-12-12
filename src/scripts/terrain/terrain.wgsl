struct P {
  control: vec4f,
  tone: vec4f,
}
@group(0) @binding(0) var<uniform> p: P;
struct V {
  @builtin(position) pos: vec4f,
  @location(0) col: vec4f,
  @location(1) uv: vec2f,
}
fn h(v: vec2f) -> f32 {
  return fract(sin(dot(v,vec2f(47.3,281.9)))*4123.4);
}
@vertex fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let corners=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1));
  let corner=corners[v];
  let id=vec2f(f32(i%360u),f32(i/360u));
  let t=p.control.z;
  let d=pow((id.y+0.65*h(id.yx))/90.0,1.57);
  let u=(id.x+h(id)-0.5)/359.0;
  let x=u+(u-0.5)*d*0.34+(0.001+0.006*d)*sin(25.0*d+4.0*u-t*0.51);
  let r=length(vec2f(x-p.control.x,(d-p.control.y)*0.23));
  let glimmer=p.control.w*exp(-115.0*r*r)*sin(65.0*r-1.75*t);
  let swell=sin(14.0*x+8.0*d+0.43*t)*0.004+cos(26.0*x-16.0*d-0.57*t)*0.0025+sin(48.0*x+33.0*d+0.77*t)*0.0014;
  let y=0.724+d*(0.291+swell+0.0006*glimmer);
  let wave=sin(19.0*x+44.0*d+0.87*t)+cos(82.0*d-0.64*t+7.0*x);
  let shimmer=exp(-abs(x-0.515+0.012*wave+0.019*sin(6.3*id.y*0.47))/(0.033+0.142*d));
  let phase=5.7*h(id.yx)+0.92*t+wave;
  let glint=pow(h(id),3.0);
  let master=pow(1.0-d,1.58);
  let shine=(0.068+glint*0.33+shimmer*0.69)*(0.86+0.23*sin(phase)+0.11*wave)+0.047*glimmer;
  let xy=vec2f(x,y)+corner*vec2f((1.02+glint*3.0)*(1.0+d*1.9)/p.tone.w,(0.0010+d*0.0014));
  var o: V;
  o.pos=vec4f(xy*vec2f(2,-2)+vec2f(-1,1),0,1);
  o.col=vec4f(mix(p.tone.rgb,vec3f(0.92,0.98,1.0),shimmer*glint),clamp(shine*master*0.79,0.0,0.93));
  o.uv=corner;return o;
}
@fragment fn fs_main(v: V) -> @location(0) vec4f {
  return vec4f(v.col.rgb,v.col.a*(1.0-smoothstep(0.35,1.0,length(v.uv))));
}
