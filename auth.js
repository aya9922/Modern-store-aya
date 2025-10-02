function signup() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value;
  const confirm = document.getElementById('confirmPassword').value;

  if (!name || !email || !pass || !confirm) {
    alert('يرجى تعبئة جميع الحقول.');
    return;
  }

  if (pass.length < 6) {
    alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
    return;
  }

  if (pass !== confirm) {
    alert('كلمة المرور وتأكيدها غير متطابقين.');
    return;
  }

  const user = { name, email, pass };
  localStorage.setItem('ms_user', JSON.stringify(user));
  alert('تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن.');
  window.location = 'login.html';
}

function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPassword').value;
  const saved = localStorage.getItem('ms_user');

  if (!saved) {
    alert('لا يوجد حساب مسجل. يرجى إنشاء حساب أولاً.');
    return;
  }

  const user = JSON.parse(saved);
  if (email === user.email && pass === user.pass) {
    localStorage.setItem('ms_logged', '1');
    window.location = 'dashboard.html';
  } else {
    alert('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
  }
}

function logout() {
  localStorage.removeItem('ms_logged');
  alert('تم تسجيل الخروج بنجاح.');
  window.location = 'login.html';
}

function goStore() {
  window.location = 'index.html';
}

// Dashboard welcome
if (location.pathname.endsWith('dashboard.html')) {
  const saved = localStorage.getItem('ms_user');
  const logged = localStorage.getItem('ms_logged');

  if (logged !== '1') {
    window.location = 'login.html';
  }

  if (saved) {
    const user = JSON.parse(saved);
    document.getElementById('welcomeMsg').textContent = `مرحباً ${user.name} 👋`;
  }
}
