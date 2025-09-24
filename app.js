document.getElementById('year').textContent=new Date().getFullYear();

// Simulação de autenticação
function getUsers(){
  return JSON.parse(localStorage.getItem('gamelux_users')||'[]');
}
function saveUsers(users){
  localStorage.setItem('gamelux_users', JSON.stringify(users));
}

// Registo
const regForm = document.getElementById('register-form');
if(regForm){
  regForm.addEventListener('submit', e=>{
    e.preventDefault();
    const name=document.getElementById('register-name').value;
    const email=document.getElementById('register-email').value;
    const pass=document.getElementById('register-password').value;
    const confirm=document.getElementById('register-confirm').value;
    if(pass!==confirm){alert('Passwords não coincidem'); return;}
    let users=getUsers();
    if(users.find(u=>u.email===email)){alert('Email já registado'); return;}
    users.push({name,email,pass});
    saveUsers(users);
    alert('Conta criada com sucesso! Agora pode entrar.');
    window.location='login.html';
  });
}

// Login
const loginForm=document.getElementById('login-form');
if(loginForm){
  loginForm.addEventListener('submit', e=>{
    e.preventDefault();
    const email=document.getElementById('login-email').value;
    const pass=document.getElementById('login-password').value;
    let users=getUsers();
    let user=users.find(u=>u.email===email && u.pass===pass);
    if(!user){alert('Credenciais inválidas'); return;}
    localStorage.setItem('gamelux_logged', JSON.stringify(user));
    window.location='index.html';
  });
}

// Index nav update
if(document.getElementById('nav-links')){
  let user=JSON.parse(localStorage.getItem('gamelux_logged')||'null');
  if(user){
    const nav=document.getElementById('nav-links');
    nav.innerHTML=`<span>Bem-vindo, ${user.name}</span> <a href="#" id="logout-link">Sair</a>`;
    document.getElementById('logout-link').addEventListener('click', e=>{
      e.preventDefault();
      localStorage.removeItem('gamelux_logged');
      window.location='index.html';
    });
  }
}
