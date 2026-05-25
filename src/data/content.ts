export const content = {
  nav: {
    about: { en: 'About', ko: '소개' },
    skills: { en: 'Skills', ko: '기술' },
    education: { en: 'Education', ko: '학력' },
    experience: { en: 'Experience', ko: '경력' },
    projects: { en: 'Projects', ko: '프로젝트' },
    hobbies: { en: 'Hobbies', ko: '취미' },
    contact: { en: 'Contact', ko: '연락처' },
  },

  hero: {
    greeting: { en: 'Hi, I\'m', ko: '안녕하세요,' },
    name: 'Eunyoung Kim',
    role: {
      en: 'Software Engineer',
      ko: '소프트웨어 엔지니어',
    },
    tagline: {
      en: 'Building things people love, one commit at a time.',
      ko: '사람들이 사랑하는 것을 만듭니다, 한 커밋씩.',
    },
    cta: { en: 'View My Work', ko: '작업 보기' },
    contactBtn: { en: 'Get In Touch', ko: '연락하기' },
  },

  about: {
    title: { en: 'About Me', ko: '소개' },
    bio: {
      en: `I'm a software engineer passionate about building products that make a real difference.
I enjoy working across the full stack — from crafting clean UI to designing robust backend systems.
Currently open to new opportunities in both Korea and the US.`,
      ko: `저는 실질적인 차이를 만드는 제품 개발에 열정을 가진 소프트웨어 엔지니어입니다.
클린한 UI 설계부터 견고한 백엔드 시스템 설계까지 풀스택 작업을 즐깁니다.
현재 한국과 미국 모두에서 새로운 기회를 찾고 있습니다.`,
    },
  },

  skills: {
    title: { en: 'Skills', ko: '기술 스택' },
    categories: [
      {
        name: { en: 'Languages', ko: '언어' },
        items: ['TypeScript', 'Python', 'Java', 'C++'],
      },
      {
        name: { en: 'Frontend', ko: '프론트엔드' },
        items: ['React', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
      },
      {
        name: { en: 'Backend', ko: '백엔드' },
        items: ['Node.js', 'FastAPI', 'Spring Boot', 'REST APIs'],
      },
      {
        name: { en: 'Tools & Infra', ko: '도구 & 인프라' },
        items: ['Git', 'Docker', 'AWS', 'PostgreSQL'],
      },
    ],
  },

  certifications: {
    title: '자격증',
    items: [
      {
        name: '정보처리산업기사',
        issuer: '한국산업인력공단',
        date: '2014.08.22',
      },
    ],
  },

  education: {
    title: { en: 'Education', ko: '학력' },
    items: [
      {
        school: { en: 'Your University Name', ko: '대학교 이름' },
        degree: {
          en: 'B.S. in Computer Science',
          ko: '컴퓨터공학 학사',
        },
        period: '2020 – 2024',
        gpa: '3.9 / 4.0',
        notes: {
          en: 'Dean\'s List · Relevant coursework: Algorithms, OS, ML, Distributed Systems',
          ko: '우등생 명단 · 주요 과목: 알고리즘, 운영체제, 머신러닝, 분산시스템',
        },
      },
    ],
  },

  experience: {
    title: { en: 'Experience', ko: '경력' },
    items: [
      {
        company: 'Company Name',
        role: { en: 'Software Engineer Intern', ko: '소프트웨어 엔지니어 인턴' },
        period: { en: 'Jun 2023 – Aug 2023', ko: '2023년 6월 – 2023년 8월' },
        location: { en: 'Seoul, Korea', ko: '서울, 한국' },
        bullets: {
          en: [
            'Built a real-time dashboard reducing incident response time by 40%.',
            'Designed REST APIs consumed by 3 internal teams.',
            'Improved CI pipeline speed by 25% via parallel test execution.',
          ],
          ko: [
            '실시간 대시보드를 구축하여 인시던트 대응 시간을 40% 단축했습니다.',
            '3개 내부팀이 사용하는 REST API를 설계했습니다.',
            '병렬 테스트 실행으로 CI 파이프라인 속도를 25% 향상시켰습니다.',
          ],
        },
        tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      },
    ],
  },

  projects: {
    title: { en: 'Projects', ko: '프로젝트' },
    filterAll: { en: 'All', ko: '전체' },
    filterPersonal: { en: 'Personal', ko: '개인' },
    filterSchool: { en: 'School', ko: '학교' },
    items: [
      {
        name: 'Project Alpha',
        type: 'personal' as const,
        description: {
          en: 'A full-stack web application that helps teams manage tasks with AI-powered prioritization.',
          ko: 'AI 기반 우선순위 설정으로 팀의 업무를 관리하는 풀스택 웹 애플리케이션입니다.',
        },
        tech: ['Next.js', 'TypeScript', 'OpenAI API', 'PostgreSQL'],
        github: 'https://github.com/yourusername/project-alpha',
        demo: 'https://project-alpha.vercel.app',
        video: '',
        image: '',
      },
      {
        name: 'Project Beta',
        type: 'personal' as const,
        description: {
          en: 'A mobile-first expense tracker with real-time sync and data visualization.',
          ko: '실시간 동기화와 데이터 시각화를 갖춘 모바일 우선 지출 추적 앱입니다.',
        },
        tech: ['React Native', 'Firebase', 'D3.js'],
        github: 'https://github.com/yourusername/project-beta',
        demo: '',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        image: '',
      },
      {
        name: { en: 'OS Kernel Extension', ko: 'OS 커널 확장' },
        type: 'school' as const,
        course: { en: 'Operating Systems (CS 4410)', ko: '운영체제 (CS 4410)' },
        description: {
          en: 'Implemented virtual memory management and system call handlers in a teaching OS. Achieved 95% test coverage.',
          ko: '교육용 OS에서 가상 메모리 관리와 시스템 콜 핸들러를 구현했습니다. 테스트 커버리지 95% 달성.',
        },
        tech: ['C', 'x86 Assembly', 'GDB'],
        github: '',
        demo: '',
        video: '',
        image: '',
      },
      {
        name: { en: 'ML Image Classifier', ko: 'ML 이미지 분류기' },
        type: 'school' as const,
        course: { en: 'Machine Learning (CS 4780)', ko: '머신러닝 (CS 4780)' },
        description: {
          en: 'Built a CNN-based image classifier achieving 94% accuracy on CIFAR-10. Explored transfer learning with ResNet.',
          ko: 'CIFAR-10에서 94% 정확도를 달성한 CNN 기반 이미지 분류기를 구축했습니다. ResNet으로 전이학습을 탐구했습니다.',
        },
        tech: ['Python', 'PyTorch', 'scikit-learn'],
        github: '',
        demo: '',
        video: '',
        image: '',
      },
    ],
  },

  hobbies: {
    title: { en: 'Hobbies', ko: '취미' },
    items: [
      {
        emoji: '🎸',
        name: { en: 'Guitar', ko: '기타' },
        description: {
          en: 'Playing indie and fingerstyle guitar for 8 years.',
          ko: '8년째 인디 및 핑거스타일 기타를 치고 있습니다.',
        },
      },
      {
        emoji: '📚',
        name: { en: 'Reading', ko: '독서' },
        description: {
          en: 'Sci-fi and tech books — currently reading "The Pragmatic Programmer".',
          ko: 'SF와 기술 서적 — 현재 "실용주의 프로그래머"를 읽고 있습니다.',
        },
      },
      {
        emoji: '🏔️',
        name: { en: 'Hiking', ko: '등산' },
        description: {
          en: 'Weekend hikes in the mountains whenever the weather allows.',
          ko: '날씨가 허락할 때마다 주말 산행을 즐깁니다.',
        },
      },
      {
        emoji: '🎮',
        name: { en: 'Gaming', ko: '게임' },
        description: {
          en: 'Strategy games and indie titles.',
          ko: '전략 게임과 인디 타이틀을 즐깁니다.',
        },
      },
    ],
  },

  contact: {
    title: { en: 'Get In Touch', ko: '연락하기' },
    subtitle: {
      en: "I'm currently open to new opportunities. Whether you have a question or just want to say hi — my inbox is always open.",
      ko: '현재 새로운 기회를 찾고 있습니다. 질문이 있거나 그냥 인사하고 싶으시다면 언제든지 연락주세요.',
    },
    emailBtn: { en: 'Say Hello', ko: '이메일 보내기' },
    email: 'eun02k@gmail.com',
    links: {
      github: 'https://github.com/yourusername',
      linkedin: 'https://linkedin.com/in/yourusername',
    },
  },
}

export type Lang = 'en' | 'ko'
export function t<T extends { en: string; ko: string }>(obj: T, lang: Lang): string {
  return obj[lang]
}
