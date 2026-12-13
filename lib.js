(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.InstrumentLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function magnifier(f,D){
  const F=num(f,'البعد البؤري للعدسة'),N=num(D,'مسافة الرؤية الواضحة');
  if(F<=0)throw Error('البعد البؤري يجب أن يكون أكبر من صفر.');
  if(N<=0)throw Error('مسافة الرؤية الواضحة يجب أن تكون أكبر من صفر.');
  return {near:1+N/F,inf:N/F};
}
function microscope(fo,fe,L,D){
  const O=num(fo,'بعد الشيئية البؤري'),E=num(fe,'بعد العينية البؤري'),T=num(L,'طول الأنبوب'),N=num(D,'مسافة الرؤية الواضحة');
  if(O<=0)throw Error('بعد الشيئية البؤري يجب أن يكون أكبر من صفر.');
  if(E<=0)throw Error('بعد العينية البؤري يجب أن يكون أكبر من صفر.');
  if(T<=0)throw Error('طول الأنبوب يجب أن يكون أكبر من صفر.');
  if(N<=0)throw Error('مسافة الرؤية الواضحة يجب أن تكون أكبر من صفر.');
  if(T<=O+E)throw Error('طول الأنبوب يجب أن يزيد على مجموع البعدين البؤريين.');
  const mo=T/O,me=N/E;
  return {mo,me,total:mo*me};
}
function telescope(fo,fe,D){
  const O=num(fo,'بعد الشيئية البؤري'),E=num(fe,'بعد العينية البؤري'),N=num(D,'مسافة الرؤية الواضحة');
  if(O<=0)throw Error('بعد الشيئية البؤري يجب أن يكون أكبر من صفر.');
  if(E<=0)throw Error('بعد العينية البؤري يجب أن يكون أكبر من صفر.');
  if(N<=0)throw Error('مسافة الرؤية الواضحة يجب أن تكون أكبر من صفر.');
  if(O<=E)throw Error('بعد الشيئية البؤري يجب أن يزيد على بعد العينية البؤري.');
  const ue=E*N/(E+N);
  return {atInfinity:O/E,atNear:(O/E)*(1+E/N),tubeInfinity:O+E,tubeNear:O+ue,ue};
}
return {magnifier,microscope,telescope,fmt};
}));