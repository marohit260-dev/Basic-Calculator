
		const display = document.getElementById('display');
		const historyEl = document.getElementById('history');
		let buffer = '';
		let last = '';

		document.querySelectorAll('button.key').forEach(b=>b.addEventListener('click',()=>{
			const v=b.dataset.value; const a=b.dataset.action;
			if(v!==undefined){ if(v==='.' && display.textContent.includes('.')) return; if(display.textContent==='0' && v !== '.') display.textContent = v; else display.textContent = (display.textContent==='0' && v==='0')? '0' : (display.textContent==='0'? v : display.textContent + v); return }
			if(a){
				if(a==='clear'){ display.textContent='0'; buffer=''; historyEl.textContent=''; return }
				if(a==='neg'){ display.textContent = (parseFloat(display.textContent)||0) * -1; return }
				if(a==='percent'){ display.textContent = (parseFloat(display.textContent)||0)/100; return }
				if(a==='='){ try{ const res = Function('return '+ (buffer + display.textContent).replace(/×/g,'*').replace(/÷/g,'/'))(); historyEl.textContent = buffer+display.textContent+' ='; display.textContent = String(res); buffer=''; }catch(e){ display.textContent='Error'; buffer=''; } return }
				// operator
				buffer = buffer + display.textContent + a; historyEl.textContent = buffer; display.textContent='0';
			}
		}))

		document.getElementById('invert').addEventListener('change', e=>{
			if(e.target.checked){ document.documentElement.style.setProperty('--bg','#e9eef6'); document.documentElement.style.setProperty('--panel','#ffffff'); document.documentElement.style.setProperty('--accent','#6a9cff'); document.body.style.background='linear-gradient(180deg,#e8f1fb,#dfeffd)'; document.documentElement.style.setProperty('--btn','#f4f8fb'); document.documentElement.style.setProperty('--muted','#4b5966'); }
			else{ document.documentElement.style.removeProperty('--bg'); document.documentElement.style.removeProperty('--panel'); document.documentElement.style.removeProperty('--accent'); document.body.style.background='linear-gradient(180deg,#071028 0%, #031021 100%)'; document.documentElement.style.removeProperty('--btn'); document.documentElement.style.removeProperty('--muted'); }
		})
