// Frontend-only demo logic: auth & subscription simulated via localStorage.
// IMPORTANT: This is a frontend prototype. For production you MUST implement a backend,
// secure authentication, payment integration (Stripe/PayPal) and database.

(function(){
  const body = document.body;
  const toggle = document.getElementById('toggle-theme');
  const yearEl = document.getElementById('year');
  const modal = document.getElementById('modal-auth');
  const openLogin = document.getElementById('open-login');
  const openRegister = document.getElementById('open-register');
  const closeModal = document.getElementById('close-modal');
  const formLogin = document.getElementById('form-login');
  const formRegister = document.getElementById('form-register');
  const authMsg = document.getElementById('auth-msg');
  const ctaRegister = document.getElementById('cta-register');
  const subscribeBtn = document.getElementById('subscribe-btn');

  yearEl.textContent = new Date().getFullYear();

  // Theme
  function setTheme(t){
    body.className = t;
    toggle.textContent = t === 'light' ? 'Modo Escuro' : 'Modo Claro';
    localStorage.setItem('gamelux_theme', t);
  }
  const saved = localStorage.getItem('gamelux_theme') || 'light';
  setTheme(saved);
  toggle.addEventListener('click', e => { e.preventDefault(); setTheme(body.className === 'light' ? 'dark' : 'light'); });

  // Modal
  function openModal(form='login'){ modal.setAttribute('aria-hidden','false'); form === 'login' ? showLogin() : showRegister(); }
  function close() { modal.setAttribute('aria-hidden','true'); authMsg.textContent = ''; }
  openLogin.addEventListener('click', e => { e.preventDefault(); openModal('login'); });
  openRegister.addEventListener('click', e => { e.preventDefault(); openModal('register'); });
  ctaRegister.addEventListener('click', e => { e.preventDefault(); openModal('register'); });
  closeModal.addEventListener('click', close);

  function showLogin(){ formLogin.classList.remove('hidden'); formRegister.classList.add('hidden'); }
  function showRegister(){ formRegister.classList.remove('hidden'); formLogin.classList.add('hidden'); }

  // Simple "auth" storage
  function getUsers(){ return JSON.parse(localStorage.getItem('gamelux_users')||'[]'); }
  function saveUsers(u){ localStorage.setItem('gamelux_users', JSON.stringify(u)); }

  formRegister.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const pass = document.getElementById('reg-pass').value;
    const seller = document.getElementById('reg-seller').checked;
    const users = getUsers();
    if(users.find(x=>x.email===email)){ authMsg.textContent='Já existe uma conta com esse email.'; return; }
    users.push({name,email,pass,seller,subscribed:false});
    saveUsers(users);
    authMsg.textContent='Conta criada! Faça login.';
    showLogin();
  });

  formLogin.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const pass = document.getElementById('login-pass').value;
    const users = getUsers();
    const u = users.find(x=>x.email===email && x.pass===pass);
    if(!u){ authMsg.textContent='Credenciais inválidas.'; return; }
    localStorage.setItem('gamelux_current', JSON.stringify(u));
    authMsg.textContent='Login bem-sucedido.';
    setTimeout(()=>{ close(); checkSubscription(); }, 700);
  });

  function getCurrent(){ return JSON.parse(localStorage.getItem('gamelux_current')||'null'); }

  // Subscription simulation
  subscribeBtn.addEventListener('click', function(){
    const cur = getCurrent();
    if(!cur){ openModal('login'); authMsg.textContent='Faça login para assinar.'; return; }
    // In production, redirect to payment provider (Stripe Checkout) here.
    // We'll simulate:
    const users = getUsers();
    const idx = users.findIndex(x=>x.email===cur.email);
    if(idx!==-1){ users[idx].subscribed = true; saveUsers(users); localStorage.setItem('gamelux_current', JSON.stringify(users[idx])); alert('Assinatura concluída (simulada). Agora pode publicar anúncios.'); checkSubscription(); }
  });

  function checkSubscription(){
    const cur = getCurrent();
    if(cur){
      if(cur.subscribed){
        subscribeBtn.textContent = 'Premium ativo';
        subscribeBtn.disabled = true;
      } else {
        subscribeBtn.textContent = 'Assinar Premium';
        subscribeBtn.disabled = false;
      }
      openLogin.textContent = cur.name || 'Perfil';
      openRegister.style.display = 'none';
    } else {
      subscribeBtn.textContent = 'Assinar Premium';
      openLogin.textContent = 'Entrar';
      openRegister.style.display = 'inline-block';
    }
  }
  checkSubscription();

  // Simple buy button behavior: requires account
  document.querySelectorAll('.buy-btn').forEach(b=>{
    b.addEventListener('click', e=>{
      const cur = getCurrent();
      if(!cur){ openModal('login'); authMsg.textContent='Crie uma conta para comprar.'; return; }
      alert('Checkout simulado — implementar integração de pagamentos e backend para compras reais.');
    });
  });

  // Accessibility: close modal with ESC
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') close(); });

})();
