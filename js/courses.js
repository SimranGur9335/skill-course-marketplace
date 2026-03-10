const COURSES = [
  {
    id: 'prog-html-css',
    title: 'HTML & CSS Fundamentals',
    description: 'Build modern, responsive web pages from scratch.',
    category: 'Programming',
    duration: '4 weeks',
    rating: 4.6,
    price: 49.99,
  },
  {
    id: 'prog-js-beginners',
    title: 'JavaScript for Beginners',
    description: 'Learn core JS concepts and DOM manipulation.',
    category: 'Programming',
    duration: '5 weeks',
    rating: 4.7,
    price: 59.99,
  },
  {
    id: 'prog-adv-js',
    title: 'Advanced JavaScript',
    description: 'Master advanced JS patterns and asynchronous code.',
    category: 'Programming',
    duration: '6 weeks',
    rating: 4.7,
    price: 69.99,
  },
  {
    id: 'prog-react-dev',
    title: 'React Development',
    description: 'Build interactive UIs with components and hooks.',
    category: 'Programming',
    duration: '6 weeks',
    rating: 4.8,
    price: 79.99,
  },
  {
    id: 'prog-fullstack',
    title: 'Full Stack Web Development',
    description: 'From frontend to backend with real-world projects.',
    category: 'Programming',
    duration: '6 months',
    rating: 4.8,
    price: 149.99,
  },
  {
    id: 'prog-python',
    title: 'Python Programming',
    description: 'Write clean, efficient Python code.',
    category: 'Programming',
    duration: '5 weeks',
    rating: 4.7,
    price: 64.99,
  },
  {
    id: 'prog-java',
    title: 'Java Programming',
    description: 'Object-oriented programming with Java.',
    category: 'Programming',
    duration: '6 weeks',
    rating: 4.5,
    price: 69.99,
  },
  {
    id: 'prog-cpp',
    title: 'C++ Programming',
    description: 'Learn C++ from basics to advanced topics.',
    category: 'Programming',
    duration: '6 weeks',
    rating: 4.4,
    price: 64.99,
  },
  {
    id: 'prog-node',
    title: 'Node.js Development',
    description: 'Build backend APIs with Node.js and Express.',
    category: 'Programming',
    duration: '5 weeks',
    rating: 4.6,
    price: 74.99,
  },
  {
    id: 'prog-django',
    title: 'Django Web Development',
    description: 'Rapid web development with Django framework.',
    category: 'Programming',
    duration: '6 weeks',
    rating: 4.6,
    price: 79.99,
  },
  {
    id: 'ds-fundamentals',
    title: 'Data Science Fundamentals',
    description: 'Understand the data science lifecycle and tools.',
    category: 'Data Science & AI',
    duration: '6 weeks',
    rating: 4.6,
    price: 89.99,
  },
  {
    id: 'ds-ml-python',
    title: 'Machine Learning with Python',
    description: 'Build and evaluate ML models using Python.',
    category: 'Data Science & AI',
    duration: '10 weeks',
    rating: 4.8,
    price: 129.99,
  },
  {
    id: 'ds-ai-basics',
    title: 'Artificial Intelligence Basics',
    description: 'Introduction to AI concepts and applications.',
    category: 'Data Science & AI',
    duration: '5 weeks',
    rating: 4.5,
    price: 79.99,
  },
  {
    id: 'ds-deep-learning',
    title: 'Deep Learning Fundamentals',
    description: 'Neural networks, CNNs, and deep learning basics.',
    category: 'Data Science & AI',
    duration: '8 weeks',
    rating: 4.7,
    price: 119.99,
  },
  {
    id: 'ds-analysis-python',
    title: 'Data Analysis with Python',
    description: 'Pandas, NumPy, and data visualization.',
    category: 'Data Science & AI',
    duration: '6 weeks',
    rating: 4.7,
    price: 89.99,
  },
  {
    id: 'ds-statistics',
    title: 'Statistics for Data Science',
    description: 'Core statistics concepts for DS and ML.',
    category: 'Data Science & AI',
    duration: '6 weeks',
    rating: 4.6,
    price: 84.99,
  },
  {
    id: 'cyber-fundamentals',
    title: 'Cybersecurity Fundamentals',
    description: 'Foundations of information security.',
    category: 'Cybersecurity',
    duration: '6 weeks',
    rating: 4.5,
    price: 79.99,
  },
  {
    id: 'cyber-ethical-hacking',
    title: 'Ethical Hacking',
    description: 'Penetration testing and ethical hacking techniques.',
    category: 'Cybersecurity',
    duration: '8 weeks',
    rating: 4.7,
    price: 109.99,
  },
  {
    id: 'cyber-network-security',
    title: 'Network Security',
    description: 'Secure networks and prevent attacks.',
    category: 'Cybersecurity',
    duration: '6 weeks',
    rating: 4.5,
    price: 89.99,
  },
  {
    id: 'cyber-pentesting',
    title: 'Penetration Testing',
    description: 'Advanced penetration testing methodologies.',
    category: 'Cybersecurity',
    duration: '8 weeks',
    rating: 4.6,
    price: 119.99,
  },
  {
    id: 'cyber-web-security',
    title: 'Web Application Security',
    description: 'Identify and mitigate web app vulnerabilities.',
    category: 'Cybersecurity',
    duration: '6 weeks',
    rating: 4.6,
    price: 99.99,
  },
  {
    id: 'cloud-aws-practitioner',
    title: 'AWS Cloud Practitioner',
    description: 'Fundamentals of AWS cloud platform.',
    category: 'Cloud Computing',
    duration: '6 weeks',
    rating: 4.6,
    price: 99.99,
  },
  {
    id: 'cloud-aws-architect',
    title: 'AWS Solutions Architect Basics',
    description: 'Core architecture patterns on AWS.',
    category: 'Cloud Computing',
    duration: '8 weeks',
    rating: 4.7,
    price: 129.99,
  },
  {
    id: 'cloud-azure-fundamentals',
    title: 'Microsoft Azure Fundamentals',
    description: 'Intro to Azure services and architecture.',
    category: 'Cloud Computing',
    duration: '6 weeks',
    rating: 4.5,
    price: 99.99,
  },
  {
    id: 'cloud-gcp-basics',
    title: 'Google Cloud Platform Basics',
    description: 'Core concepts of GCP and services.',
    category: 'Cloud Computing',
    duration: '6 weeks',
    rating: 4.5,
    price: 99.99,
  },
  {
    id: 'cloud-devops-fundamentals',
    title: 'DevOps Fundamentals',
    description: 'CI/CD, automation, and collaboration practices.',
    category: 'Cloud Computing',
    duration: '7 weeks',
    rating: 4.6,
    price: 109.99,
  },
  {
    id: 'design-uiux-fundamentals',
    title: 'UI/UX Design Fundamentals',
    description: 'Design intuitive and beautiful user experiences.',
    category: 'Design',
    duration: '6 weeks',
    rating: 4.5,
    price: 89.99,
  },
  {
    id: 'design-figma',
    title: 'Figma for Beginners',
    description: 'Design interfaces and prototypes in Figma.',
    category: 'Design',
    duration: '4 weeks',
    rating: 4.6,
    price: 69.99,
  },
  {
    id: 'design-graphic-masterclass',
    title: 'Graphic Design Masterclass',
    description: 'Visual design principles and creative projects.',
    category: 'Design',
    duration: '8 weeks',
    rating: 4.7,
    price: 109.99,
  },
  {
    id: 'design-product-basics',
    title: 'Product Design Basics',
    description: 'Concept to launch product design process.',
    category: 'Design',
    duration: '6 weeks',
    rating: 4.5,
    price: 89.99,
  },
  {
    id: 'biz-product-management',
    title: 'Product Management',
    description: 'Manage product lifecycle and roadmap.',
    category: 'Business & Management',
    duration: '8 weeks',
    rating: 4.6,
    price: 119.99,
  },
  {
    id: 'biz-project-management',
    title: 'Project Management Fundamentals',
    description: 'Plan, execute, and close projects effectively.',
    category: 'Business & Management',
    duration: '6 weeks',
    rating: 4.5,
    price: 89.99,
  },
  {
    id: 'biz-agile-scrum',
    title: 'Agile & Scrum Basics',
    description: 'Scrum framework and agile delivery.',
    category: 'Business & Management',
    duration: '4 weeks',
    rating: 4.5,
    price: 79.99,
  },
  {
    id: 'biz-entrepreneurship',
    title: 'Entrepreneurship Fundamentals',
    description: 'Start and grow your own business.',
    category: 'Business & Management',
    duration: '6 weeks',
    rating: 4.4,
    price: 89.99,
  },
  {
    id: 'mkt-digital',
    title: 'Digital Marketing',
    description: 'Campaigns across search, social, and email.',
    category: 'Marketing',
    duration: '5 weeks',
    rating: 4.6,
    price: 89.99,
  },
  {
    id: 'mkt-seo',
    title: 'SEO Fundamentals',
    description: 'Improve website visibility in search engines.',
    category: 'Marketing',
    duration: '4 weeks',
    rating: 4.5,
    price: 74.99,
  },
  {
    id: 'mkt-social-media',
    title: 'Social Media Marketing',
    description: 'Grow audiences on major social platforms.',
    category: 'Marketing',
    duration: '5 weeks',
    rating: 4.6,
    price: 84.99,
  },
  {
    id: 'mkt-content',
    title: 'Content Marketing',
    description: 'Create content that converts and engages.',
    category: 'Marketing',
    duration: '5 weeks',
    rating: 4.5,
    price: 84.99,
  },
  {
    id: 'other-blockchain',
    title: 'Blockchain Basics',
    description: 'Understand blockchain, cryptocurrencies, and use cases.',
    category: 'Other Skills',
    duration: '5 weeks',
    rating: 4.4,
    price: 99.99,
  },
  {
    id: 'other-iot',
    title: 'Internet of Things (IoT)',
    description: 'Connected devices, sensors, and platforms.',
    category: 'Other Skills',
    duration: '6 weeks',
    rating: 4.4,
    price: 99.99,
  },
  {
    id: 'other-mobile-dev',
    title: 'Mobile App Development',
    description: 'Build mobile apps with modern tools.',
    category: 'Other Skills',
    duration: '8 weeks',
    rating: 4.6,
    price: 129.99,
  },
  {
    id: 'other-game-dev',
    title: 'Game Development with Unity',
    description: 'Create 2D and 3D games using Unity.',
    category: 'Other Skills',
    duration: '8 weeks',
    rating: 4.7,
    price: 129.99,
  },
];

function renderCourses(courses) {
  const listEl = document.getElementById('courses-list');
  if (!listEl) return;

  listEl.innerHTML = '';

  if (!courses.length) {
    const empty = document.createElement('p');
    empty.textContent = 'No courses found. Try adjusting your search or filters.';
    empty.className = 'text-muted';
    listEl.appendChild(empty);
    return;
  }

  courses.forEach((course) => {
    const card = document.createElement('article');
    card.className = 'course-card';

    const title = document.createElement('h3');
    title.textContent = course.title;

    const desc = document.createElement('p');
    desc.textContent = course.description;

    const meta = document.createElement('div');
    meta.className = 'course-meta';
    meta.innerHTML = `
      <span>Duration: ${course.duration}</span>
      <span>Rating: ${course.rating.toFixed(1)}</span>
    `;

    const footer = document.createElement('div');
    footer.className = 'course-footer';

    const price = document.createElement('span');
    price.className = 'price';
    price.textContent = `$${course.price.toFixed(2)}`;

    const btn = document.createElement('button');
    btn.textContent = 'Enroll';
    btn.className = 'btn primary-btn';
    btn.id = 'course-enroll-btn';
    btn.addEventListener('click', function () {
      handleEnroll(course);
    });

    footer.appendChild(price);
    footer.appendChild(btn);

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(meta);
    card.appendChild(footer);

    listEl.appendChild(card);
  });
}

function applyFilters() {
  const searchInput = document.getElementById('search-course');
  const categorySelect = document.getElementById('category-filter');

  const searchTerm = (searchInput.value || '').trim().toLowerCase();
  const category = categorySelect.value;

  let filtered = COURSES.slice();

  if (category !== 'all') {
    filtered = filtered.filter((c) => c.category === category);
  }

  if (searchTerm) {
    filtered = filtered.filter((c) =>
      c.title.toLowerCase().includes(searchTerm)
    );
  }

  renderCourses(filtered);
}

function handleEnroll(course) {
  const courseData = {
    id: course.id,
    title: course.title,
    category: course.category,
    price: course.price,
  };
  localStorage.setItem(SELECTED_COURSE_KEY, JSON.stringify(courseData));

  const currentUser = getCurrentUser();
  if (!currentUser) {
    const proceed = confirm(
      'You need to be logged in to enroll. Go to login page now?'
    );
    if (proceed) {
      window.location.href = 'login.html';
      return;
    }
  }

  window.location.href = 'payment.html';
}

document.addEventListener('DOMContentLoaded', function () {
  if (!document.getElementById('courses-list')) return;

  renderCourses(COURSES);

  const searchInput = document.getElementById('search-course');
  const categorySelect = document.getElementById('category-filter');

  searchInput.addEventListener('input', applyFilters);
  categorySelect.addEventListener('change', applyFilters);
});

