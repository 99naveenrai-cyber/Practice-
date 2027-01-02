#!/usr/bin/env node
const fs=require('fs');
const vm=require('vm');
const path=require('path');
const root=path.resolve(__dirname,'..');
const files=['10th/maths/quadratic-equations/index.html','10th/science/chapter10/reflection-of-light/index.html','9th/maths/pythagoras-basics/index.html','6th/sst/indian-states-capitals/index.html','11th/chemistry/index.html','qindex.html','pahada-quiz.html','pahada-quiz-1.html','ideakdc_reflection_video_10mcq_sound.html'];
let count=0;
for(const file of files){
  const html=fs.readFileSync(path.join(root,file),'utf8');
  for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
    if(/\bsrc\s*=|\btype\s*=\s*["'](?:application\/ld\+json|module)/i.test(match[1])||!match[2].trim())continue;
    try{new vm.Script(match[2],{filename:file})}catch(error){console.error(error.stack);process.exitCode=1}
    count++;
  }
}
if(!process.exitCode)console.log(`Checked ${count} inline quiz scripts`);
