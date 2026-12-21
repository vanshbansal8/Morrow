(() => {
  'use strict';
  const app = document.getElementById('app');
  const root = document.createElement('div');
  root.id = 'auth';
  root.innerHTML = `
  <header><div class="brand"><img src="./favicon.svg" alt=""><div class="word">Morrow<span>.</span><small>STUDY, AT YOUR PACE</small></div></div><button type="button" class="theme">◐ Theme</button></header>
  <main class="layout">
    <section class="art"><div class="orbit" aria-hidden="true"></div><div><div class="eyebrow">Morrow workspace</div><h1>Make space<br>for <em>study.</em></h1><p>Your focus, notes, and recall practice in one calm workspace.</p></div><div class="artfoot">Study · Reset · Repeat</div></section>
    <section class="panel">
      <div class="tabs"><button type="button" data-mode="login">Log in</button><button type="button" data-mode="signup">Sign up</button></div>
      <div class="eyebrow"></div><h2></h2><p class="desc"></p>
      <form novalidate>
        <label class="email">Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com"></label>
        <label class="pass">Password<input name="password" type="password"></label>
        <p class="msg" role="status"></p>
        <button class="action"></button>
        <button type="button" class="link" data-mode="forgot">Forgot password?</button>
      </form>
    </section>
  </main>`;
  document.body.append(root);

  const $ = s => root.querySelector(s);
  const form = $('form'), email = form.elements.email, password = form.elements.password;
  const COPY = {
    login: ['Your workspace', 'Welcome back.', 'Continue to your Morrow study space.', 'Log in →'],
    signup: ['Start your workspace', 'Create an account.', 'Set up a Morrow space for your study tools.', 'Create account →'],
    forgot: ['Account help', 'Reset password.', 'We will email you a reset link.', 'Send reset link →'],
    reset: ['Account help', 'New password.', 'Choose a new password.', 'Save password →']
  };
  let mode = 'login', client = null, recovering = false;

  function say(text, ok) { const m = $('.msg'); m.textContent = text; m.classList.toggle('ok', !!ok); }
  function setMode(next) {
    mode = next;
    const [eyebrow, title, desc, action] = COPY[mode];
    $('.panel .eyebrow').textContent = eyebrow;
    $('h2').textContent = title;
    $('.desc').textContent = desc;
    $('.action').textContent = action;
    $('.email').hidden = mode === 'reset';
    $('.pass').hidden = mode === 'forgot';
    $('.link').hidden = mode !== 'login';
    $('.tabs').hidden = mode === 'reset';
    root.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    password.autocomplete = mode === 'login' ? 'current-password' : 'new-password';
    password.value = '';
    say('');
  }
  function gate(locked) {
    root.hidden = !locked;
    app.inert = locked;
    app.style.visibility = locked ? 'hidden' : '';
  }

  // Stop the study app's keyboard shortcuts from reacting to typing here.
  root.addEventListener('keydown', e => e.stopPropagation());
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-mode]');
    if (b) setMode(b.dataset.mode);
    if (e.target.closest('.theme')) document.getElementById('theme')?.click();
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!client) return;
    const mail = email.value.trim(), pass = password.value;
    if (mode !== 'reset' && !/^\S+@\S+\.\S+$/.test(mail)) return say('Enter a valid email address.');
    if (mode === 'login' && !pass) return say('Enter your password to continue.');
    if ((mode === 'signup' || mode === 'reset') && pass.length < 8) return say('Use at least 8 characters.');
    const back = location.origin + location.pathname;
    $('.action').disabled = true;
    say('Please wait…', true);
    try {
      const { data, error } =
        mode === 'login' ? await client.auth.signInWithPassword({ email: mail, password: pass }) :
        mode === 'signup' ? await client.auth.signUp({ email: mail, password: pass, options: { emailRedirectTo: back } }) :
        mode === 'forgot' ? await client.auth.resetPasswordForEmail(mail, { redirectTo: back }) :
        await client.auth.updateUser({ password: pass });
      if (error) throw error;
      password.value = '';
      if (mode === 'signup' && !data.session) say('Check your email to confirm your account.', true);
      else if (mode === 'forgot') say('If that email has an account, a reset link is on its way.', true);
      else if (mode === 'reset') { recovering = false; setMode('login'); gate(false); }
      else say('');
    } catch (err) {
      say(err.message || 'Something went wrong. Check your connection and try again.');
    } finally {
      $('.action').disabled = false;
    }
  });

  // Keep a "Log out" button in the app header, even when the app redraws it.
  function addLogout() {
    const top = app.querySelector('header.top');
    if (!top || top.querySelector('#logout')) return;
    const b = document.createElement('button');
    b.id = 'logout';
    b.type = 'button';
    b.textContent = 'Log out';
    b.onclick = () => client?.auth.signOut({ scope: 'local' });
    top.append(b);
  }
  new MutationObserver(addLogout).observe(app, { childList: true, subtree: true });
  addLogout();

  setMode('login');
  gate(true);

  const cfg = window.MORROW_CONFIG || {};
  if (!window.supabase || !/^https:\/\//.test(cfg.supabaseUrl) || !cfg.supabaseKey || cfg.supabaseKey.startsWith('PASTE_')) {
    $('.action').disabled = true;
    say('Login is not set up yet. Add your Supabase URL and key in config.js.');
    return;
  }
  client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey);
  client.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') { recovering = true; setMode('reset'); }
    if (event === 'SIGNED_OUT') { recovering = false; setMode('login'); }
    gate(!session || recovering);
  });
})();
