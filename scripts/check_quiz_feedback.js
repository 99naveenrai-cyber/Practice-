#!/usr/bin/env node
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const known=[
  '10th/maths/quadratic-equations/index.html',
  '10th/science/chapter10/reflection-of-light/index.html',
  '9th/maths/pythagoras-basics/index.html',
  '6th/sst/indian-states-capitals/index.html',
  '11th/chemistry/index.html',
  'qindex.html',
  'pahada-quiz.html',
  'pahada-quiz-1.html',
  'ideakdc_reflection_video_10mcq_sound.html'
];
const quizPages=new Set(known);
function visit(dir){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    if(['_site','learn','work','.git','node_modules'].includes(entry.name))continue;
    const target=path.join(dir,entry.name);
    if(entry.isDirectory())visit(target);
    else if(entry.name.endsWith('.html')){
      const rel=path.relative(root,target).replaceAll('\\','/');
      const html=fs.readFileSync(target,'utf8');
      if(/quiz/i.test(entry.name)||/"@type"\s*:\s*"Quiz"/.test(html))quizPages.add(rel);
    }
  }
}
visit(root);
const errors=[];
for(const rel of quizPages){
  const file=path.join(root,rel);
  if(!fs.existsSync(file)){errors.push(`${rel}: missing quiz page`);continue}
  const html=fs.readFileSync(file,'utf8');
  if(!html.includes('/assets/js/quiz-feedback.js'))errors.push(`${rel}: load the shared feedback module`);
  if(!html.includes('PracticeKarloFeedback.show')&&rel!=='11th/chemistry/index.html')errors.push(`${rel}: use PracticeKarloFeedback.show for answer attempts`);
}
const app=fs.readFileSync(path.join(root,'assets/js/chemistry-11-app.js'),'utf8');
if(!app.includes('PracticeKarloFeedback.show'))errors.push('Chemistry app: use the shared feedback module');
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`Checked shared feedback integration on ${quizPages.size} quizzes`);

