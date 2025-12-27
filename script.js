// Simple client-side validation for demo + Lucide icon animations
const form = document.getElementById('login-form');
const emailEl = document.getElementById('email');
const passwordEl = document.getElementById('password');
const emailErr = document.getElementById('email-error');
const passErr = document.getElementById('password-error');
const message = document.getElementById('message');
const submitBtn = document.getElementById('submit');
const toggleBtn = document.querySelector('.toggle-password');

// Render lucide icons (library loaded via CDN in the page)
if(window.lucide && typeof lucide.createIcons === 'function'){
  lucide.createIcons();
}

if(toggleBtn){
  toggleBtn.addEventListener('click', ()=>{
    const isHidden = passwordEl.type === 'password';
    passwordEl.type = isHidden ? 'text' : 'password';
    const eye = toggleBtn.querySelector('.icon-eye');
    const eyeOff = toggleBtn.querySelector('.icon-eye-off');
    if(eye) eye.classList.toggle('hidden', !isHidden);
    if(eyeOff) eyeOff.classList.toggle('hidden', isHidden);
    toggleBtn.setAttribute('aria-pressed', String(!isHidden));
  });
}

function showMessage(text, type='success'){
  message.className = 'message ' + (type==='success' ? 'success' : 'error');
  message.textContent = text;
  message.classList.remove('hidden');
}

function clearErrors(){
  emailErr.textContent = '';
  passErr.textContent = '';
  message.className = 'message hidden';
}

function resetIcons(){
  // target icons that are inside the submit button to avoid conflict with left panel lock icon
  const submitLock = submitBtn.querySelector('.icon-lock');
  const loader = submitBtn.querySelector('.icon-loader');
  const check = submitBtn.querySelector('.icon-check');
  if(submitLock) submitLock.classList.remove('hidden');
  if(loader) { loader.classList.add('hidden'); loader.classList.remove('spin'); }
  if(check) { check.classList.add('hidden'); check.classList.remove('draw'); }
}

form.addEventListener('submit', function(e){
  e.preventDefault();
  clearErrors();
  resetIcons();
  let ok = true;
  const email = emailEl.value.trim();
  const pass = passwordEl.value.trim();

  if(!email){
    emailErr.textContent = 'Email is required';
    ok = false;
  } else if(!/^\S+@\S+\.\S+$/.test(email)){
    emailErr.textContent = 'Enter a valid email';
    ok = false;
  }

  if(!pass){
    passErr.textContent = 'Password is required';
    ok = false;
  } else if(pass.length < 4){
    passErr.textContent = 'Password too short';
    ok = false;
  }

  if(!ok) {
    showMessage('Fix the highlighted fields', 'error');
    return;
  }

  // Animate: show loader, then success check (affect icons inside button only)
  const loader = submitBtn.querySelector('.icon-loader');
  const check = submitBtn.querySelector('.icon-check');
  const lock = submitBtn.querySelector('.icon-lock');

  if(lock) lock.classList.add('hidden');
  if(loader) { loader.classList.remove('hidden'); loader.classList.add('spin'); }
  submitBtn.disabled = true;

  // Simulate network/request
  setTimeout(() => {
    // hide loader
    if(loader) { loader.classList.add('hidden'); loader.classList.remove('spin'); }
    // show check and animate drawing
    if(check) {
      check.classList.remove('hidden');
      // add draw class to the svg element (lucide replaces element with svg)
      check.classList.add('draw');
    }

    showMessage('Signed in successfully — this is a demo only', 'success');
    try{ localStorage.setItem('demo_logged_in','1'); }catch(e){}
    // restore button after a short delay so user can see the animation
    setTimeout(()=>{ submitBtn.disabled = false; resetIcons(); }, 1400);
  }, 900);
});