const BALANCE_KEY='faucetpro.balance';
const SUBMISSIONS_KEY='faucetpro.submissions';
const WITHDRAWALS_KEY='faucetpro.withdrawals';
function getNumber(key,fallback){const value=Number(localStorage.getItem(key));return Number.isFinite(value)?value:fallback}
function setBalance(value){localStorage.setItem(BALANCE_KEY,String(value));document.querySelectorAll('#balance').forEach(el=>el.textContent=value)}
function getBalance(){return getNumber(BALANCE_KEY,250)}
setBalance(getBalance());
const dialog=document.querySelector('#task-dialog');
if(dialog){document.querySelectorAll('.open-task').forEach(button=>button.addEventListener('click',()=>{const task=button.closest('.task');document.querySelector('#task-id').value=task.dataset.task;document.querySelector('#dialog-title').text=document.querySelector('#dialog-title').textContent='Submit: '+task.querySelector('h3').textContent;dialog.showModal()}));document.querySelector('.close').addEventListener('click',()=>dialog.close());document.querySelector('#task-form').addEventListener('submit',event=>{event.preventDefault();const data=Object.fromEntries(new FormData(event.currentTarget));const rows=JSON.parse(localStorage.getItem(SUBMISSIONS_KEY)||'[]');rows.push({...data,status:'Pending',createdAt:new Date().toISOString()});localStorage.setItem(SUBMISSIONS_KEY,JSON.stringify(rows));dialog.close();event.currentTarget.reset();alert('Submission saved locally for demo review. Nothing was sent.')})}
const withdrawForm=document.querySelector('#withdraw-form');
if(withdrawForm){withdrawForm.addEventListener('submit',event=>{event.preventDefault();const data=Object.fromEntries(new FormData(event.currentTarget));const points=Number(data.points);if(points<1000){alert('The minimum demo withdrawal is 1,000 points.');return}if(points>getBalance()){alert('You do not have enough demo points.');return}const rows=JSON.parse(localStorage.getItem(WITHDRAWALS_KEY)||'[]');rows.push({...data,status:'Demo request',createdAt:new Date().toISOString()});localStorage.setItem(WITHDRAWALS_KEY,JSON.stringify(rows));setBalance(getBalance()-points);event.currentTarget.reset();alert('Demo withdrawal request saved locally. No payment was made.')})}
