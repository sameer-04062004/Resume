export interface RichTextSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: RichTextSegment[][];
}

export interface ProjectItem {
  title: string;
  context: string;
  bullets: RichTextSegment[][];
}

export interface EducationItem {
  institution: string;
  date?: string;
  details?: string;
  degree?: string;
  score?: string;
}

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: {
    label: string;
    url: string;
  };
  github: {
    label: string;
    url: string;
  };
  summary: RichTextSegment[];
  expertise: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: string[];
  achievements: string[];
  languages: string[];
}

export const resumeData: ResumeData = {
  name: 'Muhammad Sameer',
  headline: 'AI Engineer | Machine Learning Engineer',
  location: 'Sialkot, Pakistan',
  phone: '+92 327 5430932',
  email: 'sameer.aicore@gmail.com',
  linkedin: {
    label: 'LinkedIn',
    // Replace with your exact LinkedIn profile URL
    url: 'https://www.linkedin.com',
  },
  github: {
    label: 'GitHub',
    url: 'https://github.com/sameer-04062004',
  },
  summary: [
    {
      text: 'AI, ML Engineer and Artificial Intelligence graduate with hands-on experience building ',
      italic: true,
    },
    {
      text: 'machine learning and deep learning solutions',
      bold: true,
      italic: true,
    },
    {
      text: ' through academic projects. Led a Final Year Project on speech-based depression screening using deep learning (FYP-I), later extended to a multi-modal approach using text, audio, and facial features (FYP-II – TriDep), and developed MindBridge-RAG, a safety-aware RAG chatbot for student exam stress support. Skilled in ',
      italic: true,
    },
    {
      text: 'Python, TensorFlow, PyTorch, Scikit-learn, OpenCV, and SQL.',
      bold: true,
      italic: true,
    },
  ],
  expertise: [
    'Python',
    'SQL',
    'C++',
    'TensorFlow',
    'PyTorch',
    'Keras',
    'Scikit-learn',
    'Deep Learning',
    'Machine Learning Solutions',
    'Computer Vision',
    'OpenCV',
    'Pandas',
    'NumPy',
    'Matplotlib',
    'Seaborn',
    'RAG',
    'Hyperparameter Tuning',
    'Model Performance Evaluation',
    'Algorithm Development',
    'Git',
    'GitHub',
    'Google Colab',
    'Jupyter Notebook',
    'Problem-solving',
    'Teamwork',
    'Time Management',
    'Continuous Learning',
  ],
  experience: [
    {
      role: 'AI & Machine Learning Intern',
      company: 'Big Brains',
      location: 'Remote',
      period: 'Sept 2026 – Oct 2026',
      bullets: [
        [
          {
            text: 'Completed a hands-on AI & Machine Learning internship covering NumPy, Pandas, Matplotlib, and core ML algorithms (linear/logistic regression, KNN, SVM, decision tree, random forest), finishing with a 99% average score.',
          },
        ],
      ],
    },
  ],
  projects: [
    {
      title: 'Sequential Deep Learning Models for Emotion-Based Depression Detection',
      context: 'Final Year Project I, UMT Sialkot',
      bullets: [
        [
          {
            text: 'Built a two-stage speech emotion recognition (SER) and depression-inference pipeline using ',
          },
          { text: 'deep learning models', bold: true },
          {
            text: ' (LSTM, Bi-LSTM, 1D-CNN, and a CNN-LSTM hybrid) trained on the CREMA-D speech emotion database, with engineered acoustic features (MFCCs, ZCR, RMS energy) and audio augmentation.',
          },
        ],
        [
          { text: 'Performed ' },
          { text: 'hyperparameter tuning', bold: true },
          { text: ' and ' },
          { text: 'model performance evaluation', bold: true },
          {
            text: ' (confusion matrices, classification reports) with the best-performing C-LSTM model, using TensorFlow/Keras, Librosa, and Scikit-learn.',
          },
        ],
      ],
    },
    {
      title: 'TriDep – Multi-Modal Depression Screening',
      context: 'Final Year Project II, UMT Sialkot',
      bullets: [
        [
          {
            text: 'Built a multimodal depression screening system on the DAIC-WOZ clinical interview dataset, fusing Wav2Vec2 speech, OpenFace facial action units, and Sentence-BERT text features in a model-level fusion network.',
          },
        ],
        [
          {
            text: 'Evaluated with leave-one-subject-out cross-validation (about 70% accuracy), and improved minority-class recall using SMOTE, focal loss, and threshold tuning.',
          },
        ],
      ],
    },
    {
      title: 'MindBridge-RAG',
      context: 'Academic Project',
      bullets: [
        [
          {
            text: 'Developed a safety-aware Retrieval-Augmented Generation (RAG) chatbot to support students facing exam stress.',
          },
        ],
        [
          {
            text: 'Designed safety guardrails to ensure appropriate, context-aware responses for sensitive student wellbeing queries.',
          },
        ],
      ],
    },
    {
      title: 'Denoising Autoencoder',
      context: 'Academic Project',
      bullets: [
        [
          { text: 'Implemented a ' },
          { text: 'deep learning', bold: true },
          {
            text: ' (TensorFlow/Keras) autoencoder to remove noise from MNIST and Fashion-MNIST image datasets.',
          },
        ],
        [
          {
            text: 'Evaluated reconstruction quality with Matplotlib visualizations to benchmark model performance across varying noise levels.',
          },
        ],
      ],
    },
    {
      title: 'Course Registration Database',
      context: 'Academic Project',
      bullets: [
        [
          {
            text: 'Designed a normalized SQL database schema for course registration and student management.',
          },
        ],
        [
          {
            text: 'Structured tables to support efficient querying, data integrity, and scalability.',
          },
        ],
      ],
    },
  ],
  education: [
    {
      institution: 'University of Management and Technology (UMT), Sialkot',
      date: 'Completed July 2026',
      degree: 'BS Artificial Intelligence',
      score: 'CGPA: 3.46/4.00',
    },
    {
      institution: 'Govt. Murray College, Sialkot',
      details: 'Intermediate (A+)',
    },
    {
      institution: 'Govt. Pilot Higher Secondary School, Sialkot',
      details: 'Matriculation (A+)',
    },
  ],
  certifications: [
    "CS50P: CS50's Introduction to Programming with Python - Harvard University (2026)",
    'The AI Filmmaking Pipeline Certificate - Higgsfield Academy (July 2026)',
    'AI Fluency: Framework & Foundations - Anthropic Academy (August 2026)',
  ],
  achievements: [
    "Dean's Merit Award",
    'Gold Medalist – Govt. Murray College',
    'PEEF Scholarship',
    'Rehmat-ul-Alameen Scholarship',
  ],
  languages: [
    'Urdu (Native)',
    'Punjabi (Native)',
    'English (Professional Working Proficiency)',
  ],
};
