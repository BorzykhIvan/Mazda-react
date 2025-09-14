// /src/utils/auth.js

// Получить всех пользователей из LocalStorage
export const getUsers = () => {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
};

// Сохранить всех пользователей в LocalStorage
export const setUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

// Регистрация нового пользователя
export const registerUser = (user) => {
  const users = getUsers();
  const exists = users.some((u) => u.login === user.login);
  if (exists) return { success: false, message: "Użytkownik już istnieje" };
  users.push(user);
  setUsers(users);
  localStorage.setItem("currentUser", JSON.stringify(user));
  return { success: true };
};

// Логин пользователя
export const loginUser = ({ login, password }) => {
  const users = getUsers();
  const user = users.find((u) => u.login === login && u.password === password);
  if (!user) return { success: false, message: "Niepoprawny login lub hasło" };
  localStorage.setItem("currentUser", JSON.stringify(user));
  return { success: true, user };
};

// Получить текущего пользователя
export const getCurrentUser = () => {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
};

// Выход
export const logoutUser = () => {
  localStorage.removeItem("currentUser");
};
