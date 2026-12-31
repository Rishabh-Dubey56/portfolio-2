/* ------------------------------------------------------------------
   Everything personal on the site lives in this file.
   Edit the text here; no component needs to change.
------------------------------------------------------------------- */

export const person = {
  firstName: 'Rishabh',
  fullName: 'Rishabh Dubey',
  role: ['AI/ML', 'Engineer & Full-Stack Developer'],
  location: 'India',
  focus: 'AI/ML · Full-Stack · Generative AI',

  /* Contact email address used by the contact card and buttons. */
  email: 'dubeyrishabh997@gmail.com',
  emailPlaceholder: '[ADD YOUR EMAIL ADDRESS]',
  github: 'https://github.com/Rishabh-Dubey56',
  linkedin: 'https://linkedin.com/in/rishabh-dubey-6b0a95321',
}

export const nav = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Play', id: 'play' },
  { label: 'Contact', id: 'contact' },
]

/* Words between *stars* are set in bold. */
export const intro = {
  eyebrow: 'About me',
  heading: 'Intro',
  text:
    'Computer Science Engineering student passionate about *Artificial Intelligence*, *Machine Learning*, *Full-Stack Development*, and building practical technology solutions. I enjoy transforming ideas into *functional*, *scalable*, and *user-focused* digital products.',
}

export const stack = {
  eyebrow: 'Tech stack',
  rows: [
    ['Python', 'C', 'Java (Basic)', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    ['Artificial Intelligence', 'Machine Learning', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Generative AI fundamentals'],
    ['React', 'Next.js', 'Node.js', 'Bootstrap', 'JavaScript', 'TypeScript', 'HTML5'],
    ['Git', 'GitHub', 'VS Code', 'macOS Terminal', 'Google AI technologies'],
  ],
}

export const skills = {
  heading: ['Not just code.', 'Code that ships.'],
  rows: [
    { title: 'Programming languages', items: ['Python', 'C', 'Java (Basic)', 'JavaScript'] },
    {
      title: 'Artificial intelligence & machine learning',
      items: ['Artificial Intelligence', 'Machine Learning', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Generative AI fundamentals'],
    },
    {
      title: 'Web development',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'Bootstrap', 'Node.js'],
    },
    { title: 'Tools & technologies', items: ['Git', 'GitHub', 'VS Code', 'macOS Terminal', 'Google AI technologies'] },
    {
      title: 'Areas of interest',
      items: ['AI/ML Engineering', 'Generative AI & LLMs', 'Full-Stack Development', 'Cloud Computing', 'Data Structures & Algorithms', 'Building practical AI-powered applications'],
    },
  ],
}

export type Project = {
  /* The part in `accent` is set in the italic serif. */
  title: string
  accent?: string
  accentInline?: boolean
  category: string
  subtitle: string
  description: string
  stack: string[]
  /* Optional screenshot. Without one, a laptop with a title screen is drawn. */
  image?: string
  live?: string
  code?: string
}

export const projects = {
  eyebrow: 'Selected projects',
  heading: ['Work that', 'ships.'],
  items: [
    {
      title: 'Gauvanta',
      category: 'AI platform',
      subtitle: 'AI-Powered Dairy Management & Livestock Intelligence Platform.',
      description:
        'An AI-powered dairy management platform designed to improve livestock monitoring, dairy operations, and farm productivity through intelligent tools, voice-first interaction, and smart herd management.',
      stack: ['React', 'TypeScript', 'Node.js', 'AI/ML', 'Python'],
      /* Add live: 'https://…' or code: 'https://…' to show a link. */
    },
    {
      title: 'MedScan',
      accent: 'AI',
      accentInline: true,
      category: 'Medical AI',
      subtitle: 'AI-Based Medical Analysis Project.',
      description:
        'An AI/ML-based medical project focused on exploring intelligent medical image analysis and healthcare assistance.',
      stack: ['Python', 'Machine Learning', 'AI', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
      code: 'https://github.com/Rishabh-Dubey56/MedScanAI',
    },
    {
      title: 'Swadesh',
      accent: 'India',
      category: 'E-commerce',
      subtitle: 'Discover India. Wear Culture.',
      description:
        'A modern e-commerce platform focused on showcasing Indian culture through an online shopping experience.',
      stack: ['Next.js', 'React', 'TypeScript'],
      live: 'https://swadeshindia.vercel.app',
    },
    {
      title: 'Personal developer',
      accent: 'Portfolio',
      category: 'Web',
      subtitle: 'An interactive developer portfolio.',
      description:
        'An interactive portfolio showcasing my technical skills, development projects, professional experience, and achievements.',
      stack: ['React', 'JavaScript', 'Three.js'],
      code: 'https://github.com/Rishabh-Dubey56',
    },
  ] as Project[],
}

export const play = {
  badge: 'Track record',
  heading: 'Built fast. Shipped real.',
  text: 'Practical learning and project development. Move your mouse or use arrow keys to control the paddle.',
  label: 'Break it if you can',
  /* The two lines the bricks spell. */
  bricks: ['40+', 'AI/ML'],
  record: [
    { label: 'Projects & experiences', value: '04+' },
    { label: 'AI/ML summer training', value: '45 days' },
    { label: 'MedScan AI presentation, Team Fire', value: '1st place' },
    { label: 'C Programming Quiz', value: '3rd place' },
    { label: 'Coding challenge', value: '50 days' },
  ],
  experience: [
    {
      title: 'AI/ML Trainee',
      place: 'Inspizone Pvt. Ltd., Lucknow',
      text: 'Completed a 45-day summer training program covering C programming, HTML, CSS, JavaScript, Bootstrap, Python data science libraries, Machine Learning, and Artificial Intelligence.',
    },
    {
      title: 'Web Development Intern',
      place: 'Internship',
      text: 'Worked on frontend development concepts, responsive interfaces, and practical web development projects.',
    },
    {
      title: 'Python & AI Development',
      place: 'Practical experience',
      text: 'Explored Python programming, data analysis, and AI/ML implementation through practical learning and project development.',
    },
  ],
}

export const contact = {
  badge: 'AI/ML engineer & full-stack developer',
  /* The middle line is set in the italic gradient. */
  heading: ["Let's", 'work', 'together.'],
  text: 'I enjoy transforming ideas into functional, scalable, and user-focused digital products.',
  /* Optional Formspree/custom POST endpoint. Leave empty to use FormSubmit with person.email. */
  formEndpoint: '',
}
