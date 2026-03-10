const USERS_KEY = 'sc_users';
const CURRENT_USER_KEY = 'sc_current_user_email';
const SELECTED_COURSE_KEY = 'selectedCourse';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUserEmail() {
  return localStorage.getItem(CURRENT_USER_KEY);
}

function setCurrentUserEmail(email) {
  if (email) {
    localStorage.setItem(CURRENT_USER_KEY, email);
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

function getCurrentUser() {
  const email = getCurrentUserEmail();
  if (!email) return null;
  const users = getUsers();
  return users.find((u) => u.email === email) || null;
}

function updateUser(updatedUser) {
  const users = getUsers();
  const idx = users.findIndex((u) => u.email === updatedUser.email);
  if (idx !== -1) {
    users[idx] = updatedUser;
    saveUsers(users);
  }
}

function logoutUser() {
  setCurrentUserEmail(null);
}

function enrollCurrentUserInCourse(course) {
  const user = getCurrentUser();
  if (!user || !course) return;
  if (!Array.isArray(user.enrolledCourses)) {
    user.enrolledCourses = [];
  }
  const exists = user.enrolledCourses.some((c) => c.id === course.id);
  if (!exists) {
    user.enrolledCourses.push({
      id: course.id,
      title: course.title,
      category: course.category,
      price: course.price,
    });
    updateUser(user);
  }
}

function setupRegistration() {
  const form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim().toLowerCase();
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm-password').value;

    if (!name || !email || !password || !confirm) {
      alert('Please fill all fields.');
      return;
    }
    if (password !== confirm) {
      alert('Passwords do not match.');
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      alert('An account with this email already exists.');
      return;
    }

    users.push({
      name,
      email,
      password,
      enrolledCourses: [],
    });
    saveUsers(users);
    alert('Registration successful! You can now login.');
    window.location.href = 'login.html';
  });
}

function setupLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
      alert('Please enter email and password.');
      return;
    }

    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      alert('Invalid email or password.');
      return;
    }

    setCurrentUserEmail(user.email);
    window.location.href = 'dashboard.html';
  });
}

function setupLogoutButton() {
  const logoutBtn = document.getElementById('logout-btn');
  if (!logoutBtn) return;
  logoutBtn.addEventListener('click', function () {
    logoutUser();
    window.location.href = 'index.html';
  });
}

document.addEventListener('DOMContentLoaded', function () {
  setupRegistration();
  setupLogin();
  setupLogoutButton();
});

