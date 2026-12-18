
async function registerUser(email, password) {
 const { data, error } = await supabaseClient.auth.signUp({
  email: email,
  password: password,
  options: {
    emailRedirectTo: "http://127.0.0.1:5500/index.html"
  }
});

  if (error) {
    alert("Ошибка регистрации: " + error.message);
    return;
  }

  alert("Регистрация прошла успешно! Проверь почту для подтверждения.");
  console.log("Новый пользователь:", data.user);
}

async function loginUser(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    alert("Ошибка входа: " + error.message);
    return;
  }

  alert("Добро пожаловать в AQLONS!");
  console.log("Пользователь вошёл:", data.user);
}

async function logoutUser() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    alert("Ошибка выхода: " + error.message);
    return;
  }

  alert("Вы вышли из аккаунта.");
}
