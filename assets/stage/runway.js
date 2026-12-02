(function(){var f=document.getElementById('calc'),o=document.getElementById('calc-out-v');
function n(id){var v=parseFloat(String(document.getElementById(id).value).replace(/[£,\s]/g,''));return isFinite(v)?v:NaN}
function run(){var c=n('calc-cash'),i=n('calc-in'),x=n('calc-out');
 if([c,i,x].some(isNaN)){document.getElementById('calc-burn').textContent='Enter all three numbers.';o.innerHTML='–<span>enter all three</span>';return}
 var burn=x-i,b=document.getElementById('calc-burn'); b.textContent=burn>0?'You spend £'+burn.toLocaleString('en-GB')+' a month more than comes in.':'More comes in than goes out each month.'; if(burn<=0){o.innerHTML='∞<span>cash-positive</span>';return}
 var m=Math.max(0,c/burn); o.innerHTML=(Math.floor(m*10)/10).toFixed(1)+'<span>months</span>'}
f.addEventListener('input',run);run();})();
