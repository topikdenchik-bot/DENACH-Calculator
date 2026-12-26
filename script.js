const display = document.getElementById("display");
const history = document.getElementById("history");
let current = "0", previous = null, operator = null, resetNext = false;

function updateDisplay(){ display.textContent = current; }
function formatNumber(n){
  if(!Number.isFinite(n)) return "Ошибка";
  return String(Number(n.toPrecision(12)));
}
function inputNumber(n){
  if(current==="Ошибка" || resetNext){current=n;resetNext=false;}
  else if(current==="0") current=n;
  else if(current.replace("-","").length<15) current+=n;
  updateDisplay();
}
function inputDecimal(){
  if(current==="Ошибка" || resetNext){current="0.";resetNext=false;}
  else if(!current.includes(".")) current+=".";
  updateDisplay();
}
function chooseOperator(next){
  if(current==="Ошибка") return;
  if(operator && !resetNext){calculate();if(current==="Ошибка")return;}
  previous=Number(current);operator=next;resetNext=true;
  history.textContent=`${formatNumber(previous)} ${next}`;
}
function calculate(){
  if(operator===null || previous===null) return;
  const a=previous,b=Number(current);let result;
  switch(operator){
    case "+": result=a+b;break;
    case "-": result=a-b;break;
    case "*": result=a*b;break;
    case "/":
      if(b===0){current="Ошибка";history.textContent="На ноль делить нельзя";previous=null;operator=null;resetNext=true;updateDisplay();return;}
      result=a/b;break;
    case "%": result=a%b;break;
    default:return;
  }
  history.textContent=`${formatNumber(a)} ${operator} ${formatNumber(b)} =`;
  current=formatNumber(result);previous=null;operator=null;resetNext=true;updateDisplay();
}
function clearAll(){current="0";previous=null;operator=null;resetNext=false;history.textContent="Готов к вычислениям";updateDisplay();}
function deleteLast(){
  if(current==="Ошибка"||resetNext){current="0";resetNext=false;}
  else {current=current.length>1?current.slice(0,-1):"0";if(current==="-")current="0";}
  updateDisplay();
}
function changeSign(){
  if(current==="Ошибка")return;
  if(current!=="0")current=current.startsWith("-")?current.slice(1):"-"+current;
  updateDisplay();
}
document.querySelector(".buttons").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.number!==undefined)inputNumber(b.dataset.number);
  else if(b.dataset.operator)chooseOperator(b.dataset.operator);
  else switch(b.dataset.action){
    case "clear":clearAll();break;case "delete":deleteLast();break;
    case "decimal":inputDecimal();break;case "sign":changeSign();break;
    case "equals":calculate();break;
  }
});
document.addEventListener("keydown",e=>{
  const k=e.key;
  if(/^[0-9]$/.test(k))inputNumber(k);
  else if(k==="."||k===",")inputDecimal();
  else if(["+","-","*","/","%"].includes(k))chooseOperator(k);
  else if(k==="Enter"||k==="="){e.preventDefault();calculate();}
  else if(k==="Backspace")deleteLast();
  else if(k==="Escape")clearAll();
});
