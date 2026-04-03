async function login(email, password) {
  const res = await fetch('/.netlify/functions/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (res.ok) {
    localStorage.setItem('user', JSON.stringify(data));
    window.location.href = '/portfolio.html';
  } else {
    alert(data.error);
  }
}

async function signup(email, password) {
  const res = await fetch('/.netlify/functions/signup', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (res.ok) {
    alert('Account created!');
    window.location.href = '/login.html';
  } else {
    alert(data.error);
  }
}
