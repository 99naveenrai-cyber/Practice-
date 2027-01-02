#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname,'..');
const context = {window:{}};
vm.createContext(context);
for(const file of ['chemistry-11-bank.js','chemistry-11-ch1.js','chemistry-11-ch2.js','chemistry-11-ch3.js','chemistry-11-ch4.js','chemistry-11-extension.js']){
  const target=path.join(root,'assets','js',file);
  vm.runInContext(fs.readFileSync(target,'utf8'),context,{filename:target});
}
const chapters=context.window.CHEMISTRY_11_BANK.chapters;
const errors=[];
if(chapters.length!==4||chapters.map(c=>c.id).join(',')!=='1,2,3,4')errors.push('Expected chapters 1–4 in order');
let count=0;
for(const chapter of chapters){
  if(!chapter.topics.length)errors.push(`Chapter ${chapter.id} has no topics`);
  for(const topic of chapter.topics){
    if(!topic.subtopics.length)errors.push(`${chapter.id}/${topic.id}: no subtopics`);
    for(const type of ['single','double']){
      const set=topic[type],prefix=`${chapter.id}/${topic.id}/${type}`;
      if(set.length!==14)errors.push(`${prefix}: expected 14 questions, got ${set.length}`);
      const stems=new Set(),stages=new Set();
      for(const [i,q] of set.entries()){
        count++;const where=`${prefix}/${i+1}`,answerCount=type==='single'?1:2;
        if(q[1].length!==4)errors.push(`${where}: expected four options`);
        if(q[2].length!==answerCount||new Set(q[2]).size!==answerCount||q[2].some(n=>n<0||n>3))errors.push(`${where}: invalid correct answers`);
        for(const pair of [q[0],...q[1],q[3],q[4]])if(pair.length!==2||!pair[0]||!pair[1])errors.push(`${where}: missing English or Hindi`);
        for(const pair of [q[0],q[3],q[4]])if(!/[\u0900-\u097f]/.test(pair[1]))errors.push(`${where}: Hindi text is not in Devanagari`);
        if(i>=10&&(q[5]!==i-3||!q[6]))errors.push(`${where}: reasoning sequence must stay ordered`);
        if(new Set(q[1].map(o=>o[0])).size!==4)errors.push(`${where}: repeated options`);
        if(stems.has(q[0][0]))errors.push(`${where}: repeated question`);
        stems.add(q[0][0]);stages.add(q[5]);
      }
      for(let stage=0;stage<11;stage++)if(!stages.has(stage))errors.push(`${prefix}: missing learning stage ${stage}`);
    }
  }
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`Checked ${chapters.length} chapters, ${chapters.reduce((n,c)=>n+c.topics.length,0)} topics and ${count} bilingual questions`);
