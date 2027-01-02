/* Class 11 Chemistry · chapters present in the uploaded book */
(() => {
  const P = value => {
    const pieces = value.split('~');
    return pieces.length === 2 ? pieces : [value,value];
  };
  const Q = (stem,options,correct,explanation,hint,stage,locked=false) => [P(stem),options.map(P),Array.isArray(correct)?correct:[correct],P(explanation),P(hint),stage,locked];
  const A = rows => rows.map((row,i) => Q(...row,[0,1,2,3,3,4,5,5,6,6][i],i>=7));
  const T = (id,title,subtopics,single,double) => ({id,title:P(title),subtopics:subtopics.map(P),single,double});
  const C = (id,title,goal,topics) => ({id:String(id),title:P(title),goal:P(goal),topics});
  window.CHEMISTRY_11 = {P,Q,A,T,C};
  window.CHEMISTRY_11_BANK = {chapters:[]};
})();
