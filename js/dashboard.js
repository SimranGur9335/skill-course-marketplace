document.addEventListener('DOMContentLoaded', function () {
  const welcomeEl = document.getElementById('dashboard-welcome');
  const listEl = document.getElementById('enrolled-courses-list');
  const browseBtn = document.getElementById('browse-courses-btn');

  if (!welcomeEl || !listEl) return;

  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  welcomeEl.textContent = `Welcome, ${user.name}`;

  listEl.classList.remove('empty-state');
  listEl.innerHTML = '';

  const courses = Array.isArray(user.enrolledCourses)
    ? user.enrolledCourses
    : [];

  if (!courses.length) {
    listEl.classList.add('empty-state');
    return;
  }

  courses.forEach((course) => {
    const card = document.createElement('article');
    card.className = 'course-card';

    const title = document.createElement('h3');
    title.textContent = course.title;

    const category = document.createElement('p');
    category.textContent = course.category || '';
    category.className = 'text-muted';

    const meta = document.createElement('div');
    meta.className = 'course-meta';
    meta.innerHTML = `<span>Access: Lifetime</span><span>Price: $${Number(
      course.price || 0
    ).toFixed(2)}</span>`;

    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(meta);

    listEl.appendChild(card);
  });

  if (browseBtn) {
    browseBtn.addEventListener('click', function () {
      window.location.href = 'courses.html';
    });
  }
});

