export const content = {
  nav: {
    about: { en: 'About', ko: '소개' },
    skills: { en: 'Skills', ko: '기술' },
    education: { en: 'Education', ko: '학력' },
    experience: { en: 'Experience', ko: '경력' },
    projects: { en: 'Projects', ko: '프로젝트' },
    hobbies: { en: 'Hobbies', ko: '취미' },
    coverletter: { en: 'Cover Letter', ko: '자기소개서' },
    contact: { en: 'Contact', ko: '연락처' },
  },

  hero: {
    greeting: { en: 'Hi, I\'m', ko: '안녕하세요,' },
    name: 'Eunyoung Kim',
    role: {
      en: 'Software Engineer · Data Engineer',
      ko: '소프트웨어 엔지니어 · 데이터 엔지니어',
    },
    keywords: [
      { en: 'Full-Stack', ko: '풀스택' },
      { en: 'NLP / ML', ko: 'NLP / ML' },
      { en: 'Data Analysis', ko: '데이터 분석' },
    ],
    tagline: {
      en: 'I love building what people need.',
      ko: '사람들에게 필요한 것을 만드는 것을 사랑합니다.',
    },
    cta: { en: 'View Projects', ko: '프로젝트 보기' },
    contactBtn: { en: 'Get In Touch', ko: '연락하기' },
  },

  about: {
    title: { en: 'About Me', ko: '소개' },
    graduationPhotos: [
      { src: '/eunyoung_1.jpg', caption: { en: 'UNC Charlotte Graduation · May 2024', ko: 'UNC Charlotte 학부 졸업 · 2024년 5월' } },
      { src: '/graduate_bachelor.JPG', caption: { en: 'B.S. Graduation', ko: '학사 졸업식' } },
      { src: '/graduate_master.PNG', caption: { en: 'M.S. Graduation', ko: '석사 졸업식' } },
      { src: '/graduate_ceremony.JPG', caption: { en: 'Graduation Ceremony', ko: '졸업식' } },
      { src: '/graduate_pictures.JPG', caption: { en: 'Graduation Day', ko: '졸업식 날' } },
    ],
    bio: {
      en: `I'm a software engineer passionate about building products that make a real difference. I enjoy turning real-world problems into practical software solutions that help people work and communicate more efficiently.

I love learning new things, and I love re-learning things I thought I already knew because I believe I can always be wrong. That mindset keeps me curious and grounded.

I'm diligent, consistent, and I genuinely enjoy automating repetitive work. If something can be done better with a script, I'll write the script.

Outside of work, I like spending time with cats and dogs.`,
      ko: `저는 실질적인 차이를 만드는 제품 개발에 열정을 가진 소프트웨어 엔지니어입니다. 현실의 문제를 실용적인 소프트웨어로 풀어내는 것, 그리고 그 결과가 사람들이 더 효율적으로 일하고 소통하는 데 도움이 되는 것을 즐깁니다.

새로운 것을 배우는 것도 좋아하고, 이미 안다고 생각했던 것을 다시 배우는 것도 좋아합니다. 제가 항상 틀릴 수 있다고 생각하기 때문입니다. 그 생각이 저를 계속 겸손하고 호기심 있게 만들어줍니다.

성실하고 꾸준하며, 반복적인 일을 자동화하는 것을 좋아합니다. 스크립트로 더 잘할 수 있는 일이 있다면, 스크립트를 작성합니다.

일 외에는 고양이, 강아지와 시간 보내는 걸 좋아합니다.`,
    },
  },

  skills: {
    title: { en: 'Skills', ko: '기술 스택' },
    categories: [
      {
        name: { en: 'Languages', ko: '언어' },
        items: ['Python', 'HTML', 'CSS', 'SQL'],
      },
      {
        name: { en: 'Frontend', ko: '프론트엔드' },
        items: ['Svelte', 'SvelteKit', 'Next.js', 'Tailwind CSS'],
      },
      {
        name: { en: 'Backend & DB', ko: '백엔드 & DB' },
        items: ['FastAPI', 'RESTful API', 'PostgreSQL', 'MySQL', 'Supabase'],
      },
      {
        name: { en: 'Data & ML', ko: '데이터 & ML' },
        items: ['BERT', 'Clustering', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Streamlit'],
      },
      {
        name: { en: 'Tools', ko: '도구' },
        items: ['Linux', 'Shell scripting', 'Git', 'Vercel', 'Jira', 'Slack', 'Agile'],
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
        school: { en: 'University of North Carolina at Charlotte', ko: 'University of North Carolina at Charlotte' },
        degree: { en: 'M.S. in Computer Science', ko: '컴퓨터과학 석사' },
        period: 'Aug 2023 – May 2025',
        gpa: '3.87 / 4.0',
        notes: {
          en: 'Thesis: A Comparative Study of Clustering and BERT-Based Classification Methods for Short-Text Reflections Analysis\nCoursework: Machine Learning, Visual Analytics, Database Systems, Algorithms & Data Structures, Web/Android Programming, Secure Programming',
          ko: '졸업논문: 단문 성찰 분석을 위한 클러스터링과 BERT 기반 분류 방법의 비교 연구\n수강과목: 머신러닝, 시각적 분석, 데이터베이스 시스템, 알고리즘 & 자료구조, 웹/안드로이드 프로그래밍, 보안 프로그래밍',
        },
      },
      {
        school: { en: 'University of North Carolina at Charlotte', ko: 'University of North Carolina at Charlotte' },
        degree: { en: 'B.S. in Computer Science, Concentration in Software Engineering', ko: '컴퓨터과학 학사, 소프트웨어공학 전공' },
        period: 'Aug 2022 – May 2024',
        gpa: '4.0 / 4.0',
        notes: {
          en: 'Graduated Summa Cum Laude · Dean\'s List every semester · Tau Sigma National Honor Society\nCoursework: AI, Data Mining, Database Design, Software Engineering, Software Architecture and Design',
          ko: 'Summa Cum Laude 최우등 졸업 · 매 학기 Dean\'s List · Tau Sigma National Honor Society 회원\n수강과목: 인공지능, 데이터마이닝, 데이터베이스 설계, 소프트웨어 공학, 소프트웨어 아키텍처 및 설계',
        },
      },
      {
        school: { en: 'Central Piedmont Community College', ko: 'Central Piedmont Community College' },
        degree: { en: 'Associate in Arts', ko: 'Associate in Arts 전문학사' },
        period: 'Aug 2020 – May 2022',
        gpa: '4.0 / 4.0',
        notes: {
          en: 'Phi Theta Kappa · Student Ambassador',
          ko: 'Phi Theta Kappa 회원 · 학생 홍보대사',
        },
      },
      {
        school: { en: 'JEI University', ko: '인천재능대학교' },
        degree: { en: "Associate's Degree, Computer Information", ko: '컴퓨터정보 전문학사' },
        period: 'Mar 2013 – Feb 2015',
        gpa: '4.38 / 4.5',
        notes: {
          en: 'Ranked in the top tier (relative grading system) · Department President · Graduated with Honors · Presidential Award',
          ko: '학과 학생회장 · 우등 졸업 · 총장상 수상',
        },
      },
    ],
  },

  experience: {
    title: { en: 'Experience', ko: '경력' },
    items: [
      {
        company: { en: 'Sakak', ko: '주식회사사각' },
        role: { en: 'Software Developer', ko: '개발팀 사원' },
        period: { en: 'Nov 2025 – Feb 2026', ko: '2025년 11월 – 2026년 2월' },
        location: { en: 'South Korea · On-site', ko: '한국 · 현장근무' },
        summary: {
          en: 'Contributed to a health tech platform — automating health data collection, building REST APIs, and implementing features across backend and frontend.',
          ko: '건강 관련 플랫폼 개발에 참여하여 건강 데이터 자동 수집, REST API 구축, 백엔드·프론트엔드 기능 개발에 기여했습니다.',
        },
        bullets: {
          en: [
            'Automated collection and parsing of health prediction data from the National Health Insurance Service using Playwright and BeautifulSoup, and exposed it via a FastAPI-based REST API returning JSON.',
            'Integrated the Candiy API to encrypt collected health screening data before storing it in the database.',
            'Developed user registration and profile features for a health chatbot service, including REST API design and DB schema.',
            'Built web features using Django and Svelte/SvelteKit with Python backend implementation.',
            'Collaborated via Jira and GitHub, and leveraged Claude Code to improve development productivity.',
          ],
          ko: [
            'Playwright와 BeautifulSoup를 활용하여 국민건강보험공단의 건강예측 정보를 자동 수집·파싱하고, FastAPI 기반 REST API(JSON)로 제공.',
            'Candiy API 연동을 통해 수집한 건강검진 데이터를 암호화하여 DB에 저장하는 기능 구현.',
            '건강 챗봇 서비스의 회원가입·프로필 기능 개발 및 관련 REST API와 DB 스키마 설계.',
            'Django 및 Svelte/SvelteKit 기반 웹 기능 개발과 Python 백엔드 구현.',
            'Jira·GitHub 기반 협업 및 Claude Code를 활용한 개발 생산성 향상.',
          ],
        },
        tech: ['Python', 'FastAPI', 'Playwright', 'BeautifulSoup', 'Django', 'Svelte', 'SvelteKit', 'REST API', 'Jira', 'GitHub'],
      },
      {
        company: 'Text Analytics Lab, UNC Charlotte',
        role: { en: 'Graduate Researcher', ko: '대학원 연구원' },
        type: 'research' as const,
        period: { en: 'Aug 2024 – May 2025', ko: '2024년 8월 – 2025년 5월' },
        location: { en: 'Charlotte, NC, USA', ko: '미국 노스캐롤라이나주 샬럿' },
        summary: {
          en: 'Researched how to systematically analyze short student reflection texts — addressing the challenge of extracting meaningful patterns from unstructured educational data at scale.',
          ko: '비구조화된 교육 데이터에서 의미 있는 패턴을 도출하기 위해 단문 학생 성찰 텍스트를 NLP 기법으로 분석·분류하는 연구를 수행했습니다.',
        },
        bullets: {
          en: [
            'Manually annotated student survey data to build a labeled dataset; collaborated with researchers to establish consensus labeling criteria.',
            'Compared unsupervised clustering (K-Means, Spectral Clustering, Affinity Propagation) with supervised BERT-based models (BERT, DistilBERT) to identify the most effective approach.',
            'Thesis: "A Comparative Study of Clustering and BERT-Based Classification Methods for Short-Text Reflections Analysis"',
          ],
          ko: [
            '학생 설문 데이터를 직접 어노테이션하여 레이블 데이터셋 구축, 연구원들과 합의 기준 수립.',
            '비지도 클러스터링(K-Means, Spectral Clustering, Affinity Propagation)과 BERT 기반 지도 분류(BERT, DistilBERT) 비교를 통해 최적 방법론 탐색.',
            '졸업논문: "단문 성찰 분석을 위한 클러스터링과 BERT 기반 분류 방법의 비교 연구"',
          ],
        },
        tech: ['Python', 'Pandas', 'NumPy', 'BERT', 'DistilBERT', 'Scikit-learn', 'Sentence Transformers', 'Matplotlib', 'Seaborn', 'Google Colab'],
      },
      {
        company: 'University of North Carolina at Charlotte',
        role: { en: 'Teaching Assistant – Software Engineering', ko: '조교 – 소프트웨어 공학' },
        period: { en: 'Aug 2024 – May 2025 · Fall 2024 & Spring 2025', ko: '2024년 8월 – 2025년 5월 · Fall 2024 & Spring 2025' },
        location: { en: 'Charlotte, NC, USA', ko: '미국 노스캐롤라이나주 샬럿' },
        summary: {
          en: 'Supported students in a Software Engineering course — bridging the gap between lecture content and practical coding challenges.',
          ko: '소프트웨어 공학 수업에서 강의 내용과 실습 사이의 간극을 좁히며 학생들의 학습을 지원했습니다.',
        },
        bullets: {
          en: [
            'Assisted students with debugging and coding questions; prepared and reviewed course materials.',
            'Graded assignments and exams, and supervised exams.',
            'Provided individualized guidance and feedback to help students overcome challenges.',
          ],
          ko: [
            '디버깅 및 코딩 질문 지원, 강의 자료 준비·검토.',
            '과제 및 시험 채점, 시험 감독.',
            '학생 개인별 지도와 피드백으로 어려움 해소 지원.',
          ],
        },
        tech: ['Python', 'MySQL', 'FastAPI', 'GitHub', 'Linux', 'PyCharm'],
      },
      {
        company: { en: 'CM Soft', ko: '천명소프트' },
        role: { en: 'Program Developer · Freelance', ko: '프로그램 개발자 · 프리랜서' },
        period: { en: 'Aug 2019 – Jun 2020', ko: '2019년 8월 – 2020년 6월' },
        location: { en: 'South Korea · On-site', ko: '한국 · 현장근무' },
        summary: {
          en: 'Developed new lease contract features for NH NongHyup Bank\'s fixed asset system to meet IFRS 16 international accounting standards compliance requirements.',
          ko: 'IFRS 16 국제회계기준 준수를 위해 NH농협은행 고정자산 시스템에 임대계약 처리 기능을 신규 개발했습니다.',
        },
        bullets: {
          en: [
            'Implemented lease contract change and inquiry functions for 4 organizations using Pro*C backend logic and myBuilder (UI development tool).',
            'Gained hands-on experience in financial business processes and enterprise-level data handling workflows.',
          ],
          ko: [
            'Pro*C 기반 백엔드 로직과 myBuilder(UI 개발 도구)를 활용해 4개 조직의 임대계약 변경·조회 기능 개발.',
            '금융 업무 프로세스 및 엔터프라이즈 데이터 처리 흐름 실무 경험.',
          ],
        },
        tech: ['Pro*C', 'myBuilder', 'Linux', 'Oracle'],
      },
      {
        company: { en: 'Zion Solution', ko: '시온솔루션(주)' },
        role: { en: 'Program Developer · Full-time', ko: '프로그램 개발자 · 정규직' },
        period: { en: 'Sep 2018 – May 2019', ko: '2018년 9월 – 2019년 5월' },
        location: { en: 'South Korea · On-site', ko: '한국 · 현장근무' },
        summary: {
          en: 'Contributed to a large-scale database migration of NH NongHyup Bank\'s fixed asset system from Informix to Tibero — requiring robust ETL pipeline design to ensure data integrity across the transition.',
          ko: 'NH농협은행 고정자산 시스템의 Informix → Tibero 대규모 데이터베이스 전환에 참여하여 데이터 정합성을 보장하는 ETL 파이프라인 설계를 담당했습니다.',
        },
        bullets: {
          en: [
            'Designed and implemented ETL shell scripts for data extraction, transformation, and loading — reducing conversion time by ~20%.',
            'Handled pre-processing and testing for varying data formats across business units.',
            'Designed and managed database schemas using ERwin Data Modeler, overseeing ~50 tables per business unit.',
          ],
          ko: [
            '데이터 추출·변환·적재 Shell 스크립트 설계·구현으로 데이터 전환 시간 약 20% 단축.',
            '다양한 데이터 형식 전처리 및 테스트 수행.',
            'ERwin Data Modeler로 사업체별 약 50개 테이블 스키마 설계·관리.',
          ],
        },
        tech: ['Linux', 'Shell scripting', 'UNIX', 'Tibero', 'Informix', 'ERwin'],
      },
      {
        company: { en: 'KBNS System', ko: '한국비앤에스시스템(주)' },
        role: { en: 'Program Developer · Full-time', ko: '프로그램 개발자 · 정규직' },
        period: { en: 'Jan 2015 – Jun 2015', ko: '2015년 1월 – 2015년 6월' },
        location: { en: 'South Korea · On-site', ko: '한국 · 현장근무' },
        summary: {
          en: 'Participated in the Hana-Foreign Exchange Card merger project — converting and validating large volumes of financial data to ensure a stable production launch.',
          ko: '하나외환카드 합병 프로젝트에 참여하여 대량의 금융 데이터 전환·검증을 통해 안정적인 오픈을 지원했습니다.',
        },
        bullets: {
          en: [
            'Implemented ETL processes using shell scripts to convert Foreign Exchange Card data to match Hana Card\'s database structure.',
            'Wrote CTL files based on table schemas; monitored batch execution and resolved errors.',
            'Performed repeated pre-launch testing and data validation to ensure data integrity.',
          ],
          ko: [
            'Shell 스크립트로 외환카드 데이터를 하나카드 DB 구조에 맞게 추출·변환·적재.',
            '테이블 스키마 기반 CTL 파일 작성, 배치 실행 모니터링 및 오류 분석·조치.',
            '오픈 전 반복 테스트 및 데이터 검증으로 정합성 확보.',
          ],
        },
        tech: ['Linux', 'Shell scripting', 'ETL'],
      },
    ],
  },

  projects: {
    title: { en: 'Projects', ko: '프로젝트' },
    filterAll: { en: 'All', ko: '전체' },
    filterPersonal: { en: 'Personal', ko: '개인' },
    filterSchool: { en: 'School', ko: '학교' },
    teamLabel: { en: 'Team', ko: '팀' },
    items: [
      {
        name: 'Next Level Valet',
        type: 'personal' as const,
        period: { en: 'May 2026 – Present', ko: '2026년 5월 – 진행 중' },
        description: {
          en: 'Previously, the website was managed externally through WordPress and third-party service providers.\n\nRedesigned and extended the existing website into a custom internal management system to improve operational efficiency and reduce dependency on third-party administration services.\n\n· Developed an admin dashboard for quote management and client/staff administration\n· Implemented a blog editor using TipTap for content management\n· Added review and feedback management features\n· Integrated traffic analytics for monitoring site performance\n· Improved overall workflow by centralizing previously outsourced operations\n\nPlanned enhancements:\n· QuickBooks integration to automate sales and financial tracking\n· Calendar-based scheduling system to streamline private event booking\n· CRM-style workflow automation to improve the private event sales process',
          ko: '기존에는 WordPress와 외부 서비스 업체를 통해 웹사이트를 관리했습니다.\n\n기존 사이트를 커스텀 내부 관리 시스템으로 재설계·확장하여 운영 효율을 높이고 외부 관리 서비스 의존도를 줄였습니다.\n\n· 견적 관리 및 클라이언트·직원 관리를 위한 관리자 대시보드 개발\n· TipTap 기반 블로그 에디터로 콘텐츠 관리 기능 구현\n· 리뷰 및 피드백 관리 기능 추가\n· 사이트 성능 모니터링을 위한 트래픽 분석 통합\n· 기존에 외부에 위탁하던 운영 업무를 중앙화하여 전반적인 워크플로우 개선\n\n향후 개선 계획:\n· QuickBooks 연동으로 매출 및 재무 추적 자동화\n· 캘린더 기반 예약 시스템으로 프라이빗 이벤트 예약 프로세스 간소화\n· CRM 스타일 워크플로우 자동화로 영업 프로세스 개선',
        },
        tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Resend', 'Cloudflare Turnstile', 'TipTap', 'Recharts', 'Vercel'],
        github: 'https://github.com/Eunyoungkim0/nextlevelvalet',
        demo: 'https://nextlevelvalet.vercel.app',
        video: '',
        image: '',
      },
      {
        name: { en: 'Sleep Health & Lifestyle Analysis', ko: '수면 건강 & 생활습관 분석' },
        type: 'school' as const,
        team: true,
        course: { en: 'ITCS 5122 Visual Analytics · UNC Charlotte', ko: 'ITCS 5122 시각적 분석 · UNC Charlotte' },
        period: { en: 'Mar 2025 – May 2025', ko: '2025년 3월 – 2025년 5월' },
        description: {
          en: 'Built an interactive visual analytics dashboard to help users explore correlations between sleep health and lifestyle factors through data-driven insights.\n\n· Designed dynamic charts to visualize relationships across sleep quality, stress, BMI, and other lifestyle variables\n· Integrated an OpenAI-powered sleep quality prediction feature based on user input\n· Applied machine learning models (Scikit-learn) to uncover patterns in the dataset\n\n※ Live demo deployed; OpenAI API key has expired — prediction feature may be unavailable.',
          ko: '수면 건강과 생활 습관 간의 상관관계를 데이터 기반으로 탐색할 수 있는 인터랙티브 시각화 대시보드를 개발했습니다.\n\n· 수면 품질, 스트레스, BMI 등 변수 간 관계를 시각화하는 동적 차트 설계\n· OpenAI 기반 수면 품질 예측 기능 통합\n· Scikit-learn 머신러닝 모델로 데이터 패턴 분석\n\n※ 데모는 배포되어 있으나 OpenAI API 키 만료로 예측 기능이 동작하지 않을 수 있습니다.',
        },
        tech: ['Python', 'Streamlit', 'Pandas', 'Scikit-learn', 'Jupyter Notebook'],
        github: 'https://github.com/Eunyoungkim0/visual_analytics_project',
        demo: 'https://eunyoungkim0-visual-analytics-project-midterm-project-5ijcrf.streamlit.app/',
        video: '',
        image: '',
      },
      {
        name: 'Student Reflection Analysis',
        type: 'school' as const,
        course: { en: 'Graduate Research · UNC Charlotte', ko: '대학원 연구 · UNC Charlotte' },
        period: { en: 'Aug 2024 – May 2025', ko: '2024년 8월 – 2025년 5월' },
        docs: 'https://docs.google.com/presentation/d/1RFX3WOgC5PLKSR3sPJ5gzLqkwO08ph03ei7Joqhtgt8/edit?usp=sharing',
        description: {
          en: 'Developed a research tool to support NLP-based analysis of student reflection text, addressing the challenge of systematically evaluating open-ended written responses at scale.\n\n· Compared multiple Transformer embeddings (BERT, SBERT, RoBERTa, DistilBERT) and clustering algorithms (K-Means, Spectral Clustering, Affinity Propagation) to identify optimal configurations\n· Fine-tuned a BERT-based classification model with k-fold cross-validation\n· Automated evaluation metric visualization including Silhouette Score, NMI, Purity, F1 Score, and confusion matrices',
          ko: '대규모 자유 형식 학생 성찰 텍스트를 체계적으로 분석하기 위한 NLP 기반 연구 도구를 개발했습니다.\n\n· 다양한 Transformer 임베딩(BERT, SBERT, RoBERTa, DistilBERT)과 클러스터링 알고리즘(K-Means, Spectral Clustering, Affinity Propagation) 비교 분석으로 최적 구성 탐색\n· BERT 기반 분류 모델 파인튜닝 및 k-fold 교차검증 구현\n· Silhouette Score, NMI, Purity, F1 Score, 혼동 행렬 등 평가 지표 자동 시각화',
        },
        tech: ['Python', 'Streamlit', 'BERT', 'RoBERTa', 'DistilBERT', 'Sentence Transformers', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn', 'PyTorch'],
        github: 'https://github.com/Eunyoungkim0/student_reflection_analysis',
        demo: '',
        video: '',
        image: '',
      },
      {
        name: { en: 'Data Mining Projects', ko: '데이터 마이닝 프로젝트' },
        type: 'school' as const,
        course: { en: 'ITCS 3162 Introduction to Data Mining · UNC Charlotte', ko: 'ITCS 3162 데이터 마이닝 입문 · UNC Charlotte' },
        period: { en: 'Feb 2024 – May 2024', ko: '2024년 2월 – 2024년 5월' },
        description: {
          en: 'Applied data mining techniques to answer real-world analytical questions across four domains, each using a different dataset and methodology.\n\n· EDA — Identified purchasing patterns and seasonal trends from NYC coffee shop customer data\n· Classification — Predicted mental health indicators from music preference data using a classification model\n· Regression — Built a used car price prediction model using linear regression across variables including model, year, mileage, and accident history\n· Clustering — Segmented customer personality types from demographic data and analyzed product preference and shopping channel behavior',
          ko: '다양한 데이터 마이닝 기법을 활용해 4개 도메인에서 실제 분석 질문에 답한 프로젝트 모음입니다.\n\n· EDA — 뉴욕 커피 매장 고객 데이터에서 구매 패턴 및 계절성 트렌드 분석\n· 분류 — 음악 취향 데이터로 정신건강 지표를 예측하는 분류 모델 구현\n· 회귀 — 차종, 연식, 주행거리, 사고 이력 등 변수 기반 중고차 가격 예측 선형 회귀 모델 개발\n· 클러스터링 — 인구통계 데이터로 고객 성격 유형 세분화 및 구매 채널 행동 패턴 분석',
        },
        tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
        github: '',
        demo: 'https://ekim467.wixsite.com/eunyoungs-portfolio/projects',
        video: '',
        image: '',
      },
      {
        name: { en: 'Personal Budget Application', ko: '개인 예산 관리 앱' },
        type: 'school' as const,
        course: { en: 'ITIS 5166 Network-based Application Development · UNC Charlotte', ko: 'ITIS 5166 네트워크 기반 애플리케이션 개발 · UNC Charlotte' },
        period: { en: 'Nov 2023 – Dec 2023', ko: '2023년 11월 – 2023년 12월' },
        description: {
          en: 'Built a full-stack budget management web application to help individuals track monthly expenses and gain clear visibility into their spending habits.\n\n· Designed real-time expense tracking and category-based spending visualization for intuitive financial insight\n· Implemented JWT-based authentication and data security for protected user accounts\n· Configured an Nginx-based server deployment environment',
          ko: '개인 사용자가 월별 지출을 추적하고 소비 패턴을 직관적으로 파악할 수 있는 풀스택 예산 관리 웹 애플리케이션을 개발했습니다.\n\n· 실시간 지출 추적 및 카테고리별 소비 시각화로 재정 현황 파악 지원\n· JWT 기반 사용자 인증 및 데이터 보안 처리 구현\n· Nginx 기반 서버 배포 환경 직접 구성',
        },
        tech: ['AngularJS', 'Node.js', 'HTML', 'CSS', 'MySQL', 'nginx'],
        github: 'https://github.com/Eunyoungkim0/personal-budget-final',
        demo: '',
        video: '',
        image: '',
      },
      {
        name: { en: 'Restaurant Management API', ko: '레스토랑 관리 API' },
        type: 'school' as const,
        team: true,
        course: { en: 'ITSC 3155 Software Engineering · UNC Charlotte', ko: 'ITSC 3155 소프트웨어 공학 · UNC Charlotte' },
        period: { en: 'Nov 2023 – Dec 2023', ko: '2023년 11월 – 2023년 12월' },
        description: {
          en: 'Designed and built a RESTful API backend for a restaurant ordering and management system, centralizing menu, order, and payment operations into a single structured service.\n\n· Implemented menu and ingredient management, order processing with detail tracking, and payment handling\n· Added promo codes, customer reviews, and user/guest authentication\n· Structured with a layered architecture (routers, controllers, schemas, models) and automated testing via pytest',
          ko: '레스토랑의 메뉴, 주문, 결제를 통합 관리하기 위한 RESTful API 백엔드를 설계·구현했습니다.\n\n· 메뉴·재료 관리, 주문 상세 추적, 결제 처리 기능 구현\n· 프로모션 코드, 고객 리뷰, 사용자/게스트 인증 기능 추가\n· 라우터·컨트롤러·스키마·모델의 계층형 아키텍처 설계 및 pytest 자동화 테스트 구현',
        },
        tech: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'pytest', 'uvicorn'],
        github: 'https://github.com/Eunyoungkim0/ITSC3155-FinalProject',
        demo: '',
        video: '',
        image: '',
      },
      {
        name: 'ClassPlus',
        type: 'school' as const,
        team: true,
        course: { en: 'ITSC 4155 Software Development Projects · UNC Charlotte', ko: 'ITSC 4155 소프트웨어 개발 프로젝트 · UNC Charlotte' },
        period: { en: 'Oct 2023 – Dec 2023', ko: '2023년 10월 – 2023년 12월' },
        description: {
          en: 'Developed a web-based academic collaboration platform designed to improve the learning experience and communication between students and instructors through structured course and group management.\n\n· Implemented role-based system (Student, Professor, TA) to support different user workflows\n· Built course enrollment, note and quiz sharing, and study group creation features\n· Developed an availability-based scheduling system to automatically recommend optimal meeting times for group collaboration\n· Enabled instructors to monitor student progress, respond to questions, and manage community content',
          ko: '학생과 교수 간 소통 및 학습 경험 향상을 목표로, 강좌·그룹 관리 기반의 웹 학습 협업 플랫폼을 개발했습니다.\n\n· 역할 기반 시스템(학생 / 교수 / 조교)을 설계하여 사용자별 워크플로우 지원\n· 강좌 등록, 노트·퀴즈 공유, 스터디 그룹 생성 기능 구현\n· 가용 시간 기반 자동 미팅 시간 추천 스케줄링 시스템 개발\n· 교수 및 조교가 학생 진도 모니터링, 질문 응답, 커뮤니티 콘텐츠 관리 가능',
        },
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
        github: 'https://github.com/Eunyoungkim0/ClassPlus-Web-Application',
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
        emoji: '🍳',
        name: { en: 'Cooking', ko: '요리' },
        images: [
          '/makgeolli_1.jpeg',
          '/makgeolli_2.JPG',
          '/makgeolli_3.JPG',
          '/makgeolli_4.JPG',
          '/strawberry_1.jpeg',
          '/strawberry_2.JPG',
          '/strawberry_3.jpeg',
          '/strawberry_4.jpeg',
          '/strawberry_5.JPG',
        ],
        description: {
          en: 'Living in Charlotte during grad school — a city with almost no Koreans — meant Korean food was hard to come by. So I started making it myself, and somewhere along the way I genuinely fell in love with cooking. If I wanted oxtail soup, I bought the oxtail. Poo Pad Pong Curry meant sourcing real Thai chili paste. I even made makgeolli from scratch with rice and nuruk when I was craving it. Recently picked strawberries at a farm and turned them into jam. Evidence below.',
          ko: '유학 시절 한국인이 드문 동네에 살다 보니 한국 음식을 쉽게 접할 수가 없었습니다. 그래서 직접 만들어 먹기 시작했고, 그러다 요리에 재미를 붙이게 되었습니다. 꼬리곰탕이 먹고 싶으면 소꼬리를 사와서 끓이고, 푸팟퐁커리가 먹고 싶으면 타이칠리페이스트를 구해서 만들어 먹었습니다. 막걸리가 마시고 싶을 때는 쌀과 누룩을 사서 직접 담아 먹기도 했습니다. 딸기 농장에서 딸기를 직접 캐와서 잼도 만들었어요. 증거 사진 첨부합니다.',
        },
      },
      {
        emoji: '🎬',
        name: { en: 'YouTube', ko: '유튜브' },
        description: {
          en: 'When I was preparing to study abroad, information was scattered everywhere — it took forever to find answers, and some questions never got answered at all. So I started collecting it all in one place and making videos, hoping to help people in the same situation. That\'s how @Silverstelle started, and it eventually grew a subscriber base. I also uploaded local life vlogs from Charlotte, NC, since there were almost no Koreans around to ask.',
          ko: '유학을 준비하면서 필요한 정보가 여기저기 흩어져 있어 찾는 데 시간이 많이 걸렸고, 아무리 찾아도 속 시원한 답을 얻지 못하는 것들도 있었습니다. 그래서 저와 같은 상황의 사람들에게 도움이 됐으면 하는 마음으로 정보를 한 곳에 모아 영상으로 만들기 시작했고, 자연스럽게 구독자가 생겼습니다. 또 NC 샬럿에는 한국인이 거의 없었기 때문에 현지 생활 브이로그도 함께 올리게 되었습니다. (@Silverstelle)',
        },
        link: 'https://www.youtube.com/@Silverstelle',
      },
      {
        emoji: '🐕',
        name: { en: 'Dogs', ko: '강아지' },
        description: {
          en: 'I enjoy spending time with dogs — playing with them and doing simple training activities. It\'s one of the best ways for me to relieve stress and recharge.',
          ko: '강아지와 함께 놀고 간단한 훈련 활동을 하면서 시간을 보내는 것을 좋아합니다. 스트레스를 풀고 에너지를 충전하는 저만의 방법입니다.',
        },
      },
    ],
  },

  coverletter: {
    title: { en: 'Cover Letter', ko: '자기소개서' },
    items: [
      {
        q: { en: 'Why I Became a Developer', ko: '개발자가 된 이유' },
        a: {
          en: `My interest in programming started in middle school with a basic C language course. My teacher encouraged me to pursue a CS-related field, and I found the work genuinely engaging — even things like Excel functions were exciting to figure out. That curiosity led me to study Computer Information and begin my career as a developer.

As I worked, I kept feeling gaps in my knowledge, especially around AI. Most cutting-edge resources were in English, so I decided to study in the US, where the technology is most active. I earned my Master's in Computer Science there.

In graduate school, I worked in a Text Analytics Lab, fine-tuning BERT-based models to analyze and classify student challenges from survey data. That experience deepened my passion for AI and confirmed my goal of growing as an AI developer.`,
          ko: `중학교 때 C 언어 기초를 배울 기회가 있었는데, 선생님께서 컴퓨터 관련 학과 진학을 추천해 주셨고 저도 흥미를 느꼈습니다. 엑셀의 다양한 함수를 활용하는 것도 재미있게 배우던 경험이 있어, 망설임 없이 컴퓨터정보과에 진학하여 개발자의 길을 걷게 되었습니다.

개발자가 되어서도 계속 부족함이 느껴졌고, AI 기술을 배우고 싶었습니다. 관련 자료 대부분이 영어로 되어 있다는 것을 알게 되어, IT 분야를 선도하는 미국에서 공부하기로 결심하여 석사 학위를 취득했습니다.

대학원 시절에는 텍스트 분석 연구실에서 NLP, 특히 BERT 기반 모델을 fine-tuning하여 학생 설문 데이터의 어려움을 분석·분류하는 연구를 수행했습니다. 이 경험을 통해 AI에 대한 열정이 더욱 커졌고, AI 개발자로 성장하고자 하는 목표가 확고해졌습니다.`,
        },
      },
      {
        q: { en: 'Research Experience', ko: '연구경력' },
        a: {
          en: `I participated in research at the Text Analytics Lab, UNC Charlotte, focused on short-text classification using NLP.

[Research Goal]
The goal was to reduce the time instructors spend manually reading student survey responses by using NLP models to automatically classify student challenges — enabling faster, targeted feedback and course improvement.

[My Role]
I developed and compared text classification models:
· Applied unsupervised Clustering to group similar survey responses without labels, reducing the labeling workload for subsequent steps
· Fine-tuned BERT-based models (DistilBERT, RoBERTa) under supervised learning to compare classification performance
· Thesis: "A Comparative Study of Clustering and BERT-Based Classification Methods for Short-Text Reflections Analysis" (proquest.com/docview/3200482756)

[Research Procedure]
1. Collected survey data from Software Engineering students — 4 surveys per semester over 3 semesters
2. Collaboratively labeled the data with the research team; finalized label categories around core course topics (Python, MySQL, FastAPI, Time Management, etc.)
3. Extracted high-confidence data: single-label responses and those with ≥80% inter-annotator agreement
4. Split 80/20 into train/test sets; evaluated with 10-fold cross-validation. With ~400–500 samples, DistilBERT achieved the best performance as a lightweight model
5. Applied Task-Adaptive Pretraining (TAPT) on top of fine-tuning — performance improved by ~1%, though training time efficiency was low`,
          ko: `저는 UNC Charlotte 텍스트 분석 연구실에서 짧은 텍스트를 분석하고 분류하는 NLP 연구에 참여했습니다.

[연구 목적]
AI(자연어처리) 모델을 활용해 학생들이 겪는 도전과제를 자동으로 분류함으로써 교수자가 학생 설문조사를 일일이 읽는 데 드는 시간을 줄이고 수업 개선과 맞춤형 피드백을 지원하는 것이 목적이었습니다.

[담당 역할]
텍스트 분류 모델 개발 및 성능 비교 실험을 담당했습니다.
· 비지도학습 기반 Clustering을 적용해 라벨 없이 유사한 응답을 자동으로 묶는 실험 진행 → 이후 라벨링 작업 시간 단축
· BERT 기반 모델(DistilBERT, RoBERTa)을 fine-tuning하여 지도학습 방식으로 분류 성능 비교 분석
· 졸업 논문: "A Comparative Study of Clustering and BERT-Based Classification Methods for Short-Text Reflections Analysis" (proquest.com/docview/3200482756)

[연구 절차]
1. Software Engineering 수업 학생 대상으로 학기당 4회, 총 3학기에 걸쳐 설문 데이터 수집
2. 연구실 구성원들과 공동 라벨링 진행; 교수자가 주요 학습 주제(Python, MySQL, FastAPI, Time Management 등)를 중심으로 최종 라벨 목록 확정
3. 단일 라벨 데이터와 일치도 80% 이상의 데이터만 추출하여 신뢰도 높은 데이터셋 구축
4. 80:20으로 훈련/테스트 세트 분할, 10-fold cross-validation으로 성능 평가. 데이터가 약 400-500개로 적어 경량 모델인 DistilBERT가 가장 높은 성능 달성
5. Fine-tuning에 더해 Task-Adaptive Pretraining(TAPT) 추가 적용 → 성능 약 1% 향상, 단 훈련 시간 대비 효율은 낮음을 확인`,
        },
      },
      {
        q: { en: 'Strengths & Weaknesses', ko: '장점과 단점' },
        a: {
          en: `I have a strong ability to understand people, which helps me stay flexible and patient in working relationships. My weakness is multitasking — when many things compete for attention at once, I manage it by keeping a written priority list nearby and checking it regularly so nothing slips.

In personal matters and relationships, I tend to approach things optimistically. But for high-stakes tasks, I deliberately think through what could go wrong — and I always have a plan B ready.`,
          ko: `저는 사람에 대한 이해가 깊은 편이라, 인간관계에서 너그럽고 유연하게 행동할 수 있습니다. 단점은 멀티태스킹이 약한 것인데, 동시에 여러 일을 해야 할 때는 중요한 일들을 옆에 적어두고 틈틈이 상기시켜 스스로 관리합니다.

인간관계나 개인사에는 긍정적으로 접근하는 편이며, 꼭 해야 하는 중요한 일에는 부정적으로 접근해 성사가 안 됐을 때를 대비한 제2의 선택지도 생각해 놓는 편입니다.`,
        },
      },
      {
        q: { en: 'How I Handle Stress', ko: '스트레스 대처법' },
        a: {
          en: `When I'm under pressure, I stay focused on what needs to be solved — stress doesn't make the work disappear. Once things are resolved, I give myself a small reward: good food, music I love, or a proper sleep. Sometimes I'll pick up a small trinket or visit somewhere beautiful for fresh air. I don't need all of these at once — even one is enough to reset.`,
          ko: `스트레스 상황에서는 최대한 해결해야 하는 일에 집중합니다. 스트레스를 받는다고 해야 할 일이 없어지지는 않기 때문입니다. 해결이 끝난 후에는 스스로에게 작은 보상을 줍니다 — 좋아하는 음식을 먹거나, 좋아하는 음악을 듣거나, 잠을 푹 자거나, 귀여운 소품을 사거나, 예쁜 곳에서 바람을 쐽니다. 모두 필요하지는 않고, 이 중 하나만으로도 충분히 리프레시가 됩니다.`,
        },
      },
      {
        q: { en: 'Three Virtues for Excellence', ko: '실력자가 되기 위한 세 가지 덕목' },
        a: {
          en: `Persistence — applying new technologies and solving real problems involves a lot of trial and error. You have to be willing to push through.

Curiosity — rather than just following steps, I believe in asking why. Why this approach? Why this order? That habit of digging deeper makes it much easier to find the right solution when something goes wrong.

Diligence — the AI field moves fast. Keeping up with new techniques and actually experimenting with them takes consistent, steady effort.`,
          ko: `끈기 — 최신 기술을 적용하고 문제를 해결하는 데는 시행착오가 많습니다. 이를 극복하려면 끈기가 필요합니다.

호기심 — 단순히 기술을 따라 하기보다, 왜 이런 과정이 필요한지·순서는 왜 이런지 궁금해하며 지식을 쌓으면, 문제가 생겼을 때 적절한 해결책을 더 쉽게 찾을 수 있습니다.

부지런함 — AI 분야는 최신 기술이 빠르게 쏟아지기 때문에, 다양한 기술을 배우고 실험하려면 꾸준히 노력해야 합니다.`,
        },
      },
      {
        q: { en: 'How I Stay Current', ko: '트렌드 파악 방법' },
        a: {
          en: `I follow experienced practitioners and industry figures on LinkedIn and Facebook. Reading the papers, projects, and commentary they share is my main way of staying aware of what's happening at the frontier of the field.`,
          ko: `경험이 많은 업계 종사자나 유명인사들의 링크드인과 페이스북을 팔로우해, 그분들이 공유하는 최신 논문과 이슈들을 꾸준히 읽고 있습니다.`,
        },
      },
      {
        q: { en: 'Work Style', ko: '업무 스타일' },
        a: {
          en: `I start by writing down everything that needs to be done, then set priorities. My plan follows from those priorities. If a problem comes up mid-task, I report it to my lead right away and ask whether the deadline can be adjusted. I then re-prioritize and proceed accordingly.`,
          ko: `해야 하는 일들을 먼저 모두 작성한 다음 우선순위를 설정하고, 그에 따라 계획을 수립합니다. 진행 중 문제가 생기면 바로 사수나 팀장님께 보고하고 처리 기한을 조율합니다. 변경된 우선순위에 따라 업무를 다시 정리해 처리합니다.`,
        },
      },
      {
        q: { en: 'What Responsibility Means to Me', ko: '업무에서의 책임감' },
        a: {
          en: `Responsibility means finishing what I'm given, on time and without mistakes — but it doesn't stop there. It also means constantly looking for better ways to do the work, and when something goes wrong with a part I owned, staying with it until the problem is fully resolved. I don't hand off a problem and walk away. In team settings, it also means being available to support colleagues when they're struggling, not just focusing on my own deliverables.`,
          ko: `업무에서 책임감이란 맡은 일을 실수 없이 기한 안에 마치는 것입니다. 그리고 끊임없이 더 나은 방법을 생각하고, 내가 한 부분에서 문제가 생기면 해결될 때까지 끝까지 안고 가는 것이라고 생각합니다. 팀 프로젝트에서는 나의 역할뿐 아니라, 동료가 어려움을 겪을 때 도울 수 있는 것도 중요한 책임감이라고 생각합니다.`,
        },
      },
      {
        q: { en: 'When I Disagree', ko: '마음에 들지 않을 때' },
        a: {
          en: `If a company policy or a manager's approach doesn't sit well with me, I'll still follow it — there's usually a reason things are done that way. That said, I'd gently raise my thoughts if I felt it mattered. If a colleague does something in a way I find inefficient, I'd suggest an alternative, framed as a proposal rather than a complaint.`,
          ko: `회사나 상사의 일처리 방식이 마음에 들지 않더라도, 잘못된 것이 아닌 이상 그렇게 해온 이유가 있다고 생각합니다. 그대로 따르되, 필요하다고 느끼면 살짝 건의는 해볼 것 같습니다. 동료의 방식이 마음에 들지 않을 때는 (주로 비효율적이라고 느낄 때) 대안을 제안하는 방식으로 이야기할 것 같습니다.`,
        },
      },
    ],
  },

  contact: {
    title: { en: 'Get In Touch', ko: '연락하기' },
    subtitle: {
      en: "Whether you have a question or just want to say hi — my inbox is always open.",
      ko: '질문이 있거나 그냥 인사하고 싶으시다면 언제든지 연락주세요.',
    },
    emailBtn: { en: 'Say Hello', ko: '이메일 보내기' },
    email: 'eun02k@gmail.com',
    location: {
      en: 'Gwangmyeong-si, Gyeonggi-do (Near Cheolsan Stn, Line 7)',
      ko: '경기도 광명시 하안동 (7호선 철산역 인근)',
    },
    links: {
      github: 'https://github.com/Eunyoungkim0',
      linkedin: 'https://www.linkedin.com/in/estelle02k/',
    },
  },
}

export type Lang = 'en' | 'ko'
export function t<T extends { en: string; ko: string }>(obj: T, lang: Lang): string {
  return obj[lang]
}
