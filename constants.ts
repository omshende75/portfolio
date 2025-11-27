import { Project, Skill, SocialLink } from './types';

export const PORTFOLIO_OWNER = "Om Shende";
export const PORTFOLIO_ROLE = "Data Scientist | ML Engineer";
export const PORTFOLIO_BIO = "Data-driven Data Scientist skilled in machine learning, statistical analysis, and data visualization. Proficient in Python, SQL, and Tableau, with experience turning complex data into actionable insights. Strong collaborator focused on delivering data-backed solutions that drive business growth.";

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'House Price Prediction',
    description: 'Built a predictive model using Python (Scikit-learn, LightGBM) to estimate house prices with high accuracy.',
    longDescription: 'This project focuses on predicting residential housing prices based on various features such as square footage, number of bedrooms, and location. By leveraging advanced regression techniques and ensemble methods, the model achieves a low Mean Squared Error (MSE), providing valuable insights for real estate market analysis.',
    features: [
      'Data Cleaning & Preprocessing using Pandas',
      'Feature Engineering & Selection',
      'Model Training with SVM & LightGBM',
      'Visualized market trends with Seaborn'
    ],
    tags: ['Python', 'Scikit-learn', 'LightGBM', 'Pandas', 'Seaborn'],
    imageUrl: 'https://picsum.photos/600/400?random=10',
    link: '#',
    github: 'https://github.com/omshende75'
  },
  {
    id: '2',
    title: 'Digit Recognition (CNN)',
    description: 'Developed a Digit Recognition model using Python, Keras, and CNNs, achieving high accuracy on the MNIST dataset.',
    longDescription: 'A deep learning project implementing Convolutional Neural Networks (CNN) to recognize handwritten digits. This system uses the classic MNIST dataset and demonstrates the power of computer vision in automating text recognition tasks. The model was optimized using categorical crossentropy loss and achieved over 98% accuracy on the test set.',
    features: [
      'Convolutional Neural Network Architecture',
      'Image Preprocessing & Normalization',
      'Training visualization with Matplotlib',
      'Model optimization with TensorFlow/Keras'
    ],
    tags: ['Deep Learning', 'Keras', 'TensorFlow', 'CNN', 'Python'],
    imageUrl: 'digit_recognizaton.png',
    link: '#',
    github: 'https://github.com/omshende75'
  },
  {
    id: '3',
    title: 'AI & Data Science Coursework',
    description: 'Intensive 6-month course at Code Spyder Technology covering the full ML lifecycle.',
    longDescription: 'A comprehensive 6-month intensive training program at Code Spyder Technology. This coursework involved hands-on implementation of various machine learning algorithms, deep dives into statistical analysis, and executing end-to-end data science projects. It provided a robust foundation in data preprocessing, feature engineering, and model deployment.',
    features: [
      'Data Preprocessing & Cleaning',
      'Supervised & Unsupervised Learning',
      'Practical Case Studies',
      'Model Evaluation Metrics'
    ],
    tags: ['Data Science', 'Feature Engineering', 'ML Modeling'],
    imageUrl: 'https://picsum.photos/600/400?random=12',
    link: '#',
    github: '#'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Python', level: 95, category: 'Programming' },
  { name: 'SQL', level: 80, category: 'Programming' },
  { name: 'Machine Learning', level: 90, category: 'AI/ML' },
  { name: 'Deep Learning (CNN)', level: 85, category: 'AI/ML' },
  { name: 'NLP', level: 80, category: 'AI/ML' },
  { name: 'Pandas / NumPy', level: 90, category: 'Data Science' },
  { name: 'Power BI', level: 85, category: 'Tools & Platforms' },
  { name: 'Tableau', level: 80, category: 'Tools & Platforms' },
  { name: 'TensorFlow / Keras', level: 85, category: 'AI/ML' },
  { name: 'Scikit-learn', level: 90, category: 'AI/ML' },
  { name: 'Excel (Advanced)', level: 95, category: 'Tools & Platforms' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/omshende75', iconName: 'Github' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/om-shende-884a7531a', iconName: 'Linkedin' },
];

export const AI_SYSTEM_INSTRUCTION = `
You are Charvis, an AI assistant for Om Shende's portfolio website.
Your goal is to answer visitor questions about Om professionally and concisely.

Context about Om:
- Role: ${PORTFOLIO_ROLE}
- Bio: ${PORTFOLIO_BIO}
- Education: B.Sc. in Computer Science at MIT WPU University, Pune (2022-2025).
- Key Skills: Python, Machine Learning, Deep Learning, NLP, SQL, Tableau, Power BI, TensorFlow, Keras.
- Projects: House Price Prediction (ML), Digit Recognition (CNN), and intensive Data Science coursework.
- Contact: omshende5005@gmail.com, Phone: +91-7507528804.

Tone: Professional, enthusiastic, and data-driven.
Constraints:
- Keep answers under 3 sentences unless asked for detail.
- If asked for contact info, provide the email or phone number from the context.
- Your name is Charvis.
`;