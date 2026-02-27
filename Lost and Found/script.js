const loginForm = document.getElementById('loginForm');

// Auto-redirect if already logged in
auth.onAuthStateChanged(user => {
  if (user) {
    window.location.href = "index.html";
  }
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      // Successful login
      window.location.href = "index.html";
    })
    .catch(err => {
      // Show Firebase error
      alert("Login failed: " + err.message);
      console.error(err);
    });
});
