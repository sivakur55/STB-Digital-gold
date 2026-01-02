let metal="gold";
let prices={gold:6200,silver:80};
let wallet={gold:0,silver:0};

function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goLogin(){ showScreen('loginScreen'); }

function login(){
  const role=document.getElementById('role').value;
  showScreen('appHome');
  document.getElementById('adminPanel').style.display =
    role==='admin' ? 'block' : 'none';
  updatePriceUI();
}

function goBack(){
  if(document.getElementById('appHome').classList.contains('active'))
    showScreen('loginScreen');
  else showScreen('welcome');
}

function logout(){ showScreen('welcome'); }

function selectMetal(m){
  metal=m;
  document.getElementById('goldBtn').classList.remove('active');
  document.getElementById('silverBtn').classList.remove('active');
  document.getElementById(m+'Btn').classList.add('active');
  updatePriceUI();
}

function updatePriceUI(){
  document.getElementById('price').innerText=prices[metal];
}

function payAndBuy(){
  const amt=Number(document.getElementById('amount').value);
  if(!amt) return alert("Enter amount");
  new Razorpay({
    key:"rzp_test_1234567890",
    amount:amt*100,
    currency:"INR",
    name:"STB Jewellery",
    description:`Buy ${metal}`,
    handler:()=>{
      wallet[metal]+=amt/prices[metal];
      document.getElementById('goldBal').innerText=wallet.gold.toFixed(3);
      document.getElementById('silverBal').innerText=wallet.silver.toFixed(3);
      document.getElementById('msg').innerText="✔ Purchase Successful";
    }
  }).open();
}

function sellMetal(){
  const amt=Number(document.getElementById('amount').value);
  const grams=amt/prices[metal];
  if(wallet[metal]<grams) return alert("Insufficient balance");
  wallet[metal]-=grams;
  document.getElementById('goldBal').innerText=wallet.gold.toFixed(3);
  document.getElementById('silverBal').innerText=wallet.silver.toFixed(3);
}

function updatePrices(){
  const g=document.getElementById('goldPrice').value;
  const s=document.getElementById('silverPrice').value;
  if(g) prices.gold=Number(g);
  if(s) prices.silver=Number(s);
  updatePriceUI();
  alert("Prices Updated");
}
