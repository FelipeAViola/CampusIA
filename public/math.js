/* Point calculations use integer hundredths, independently of the assistant. */
function sumPoints(values) {
  return values.reduce((sum, value) => sum + Math.round(Number(value || 0) * 100), 0) / 100;
}
function gradeScenario(current, available, target, planned) {
  const needed = Math.max(0, sumPoints([target, -current]));
  const projected = sumPoints([current, planned]);
  return {needed, projected, possible: needed <= available,
    achieved: current >= target, shortfall: Math.max(0, sumPoints([target, -projected])),
    percentage: available > 0 ? needed / available * 100 : null};
}
function distributePoints(maxima, needed) {
  const caps=maxima.map(v=>Math.max(0,Math.round(v*100)));
  const capacity=caps.reduce((n,v)=>n+v,0),target=Math.min(capacity,Math.max(0,Math.round(needed*100)));
  if(!capacity)return caps.map(()=>0);
  const allocation=caps.map(v=>Math.floor(target*v/capacity));
  let left=target-allocation.reduce((n,v)=>n+v,0);
  for(let i=0;left>0;i=(i+1)%caps.length){if(allocation[i]<caps[i]){allocation[i]++;left--;}}
  return allocation.map(v=>v/100);
}
function assessmentPending(assessment) {
  return role==='teacher' ? rosterValues(assessment).some(v=>v===null) : !known(assessment);
}
function logAction(action, detail) {
  state.audit = [...(state.audit || []), {action, detail, role,
    at: new Date().toISOString()}].slice(-150);
}
