/* Class 11 Chemistry · chapters present in the uploaded book */
(() => {
  const P = value => {
    const pieces = value.split('~');
    return pieces.length === 2 ? pieces : [value,value];
  };
  const Q = (stem,options,correct,explanation,hint,stage,locked=false) => [P(stem),options.map(P),Array.isArray(correct)?correct:[correct],P(explanation),P(hint),stage,locked];
  const A = rows => rows.map((row,i) => Q(...row,[0,1,2,3,3,4,5,5,6,6][i],i>=7));
  // Four steps per topic and format: one anchor, then explanation, application and synthesis.
  // Keep linked textbook exercises (BF3/PCl3 and SF6) in their intended order.
  const picks = {
    measurement:[[2,3,8,9],[2,5,8,9]], mole:[[2,4,8,9],[2,4,8,9]],
    solutions:[[2,6,8,9],[2,4,7,9]],
    'particles-radiation':[[3,5,8,9],[3,6,8,9]],
    'bohr-waves':[[2,5,7,9],[2,4,8,9]],
    'orbitals-config':[[2,6,8,9],[2,5,8,9]],
    classification:[[3,6,8,9],[2,6,8,9]],
    'size-shielding':[[2,6,8,9],[2,6,7,9]],
    'energy-trends':[[2,3,5,9],[2,5,7,8]],
    'lewis-bonds':[[2,6,8,9],[2,5,8,9]],
    'parameters-polarity':[[2,7,8,9],[3,5,6,7]],
    'geometry-orbitals':[[2,7,8,9],[2,6,7,9]]
  };
  const T = (id,title,subtopics,single,double) => {
    const choice=picks[id];
    return {id,title:P(title),subtopics:subtopics.map(P),single:choice[0].map(i=>single[i]),double:choice[1].map(i=>double[i])};
  };
  const C = (id,title,goal,topics) => ({id:String(id),title:P(title),goal:P(goal),topics});
  window.CHEMISTRY_11 = {P,Q,A,T,C};
  window.CHEMISTRY_11_BANK = {chapters:[]};
})();
