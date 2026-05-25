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

I love learning new things, and I love re-learning things I thought I already knew — because I believe I can always be wrong. That mindset keeps me curious and grounded.

I'm diligent, consistent, and I genuinely enjoy automating repetitive work. If something can be done better with a script, I'll write the script.`,
      ko: `저는 실질적인 차이를 만드는 제품 개발에 열정을 가진 소프트웨어 엔지니어입니다.
클린한 UI 설계부터 견고한 백엔드 시스템 설계까지 풀스택 작업을 즐깁니다.

새로운 것을 배우는 것도 좋아하고, 이미 안다고 생각했던 것을 다시 배우는 것도 좋아합니다. 제가 항상 틀릴 수 있다고 생각하기 때문입니다. 그 생각이 저를 계속 겸손하고 호기심 있게 만들어줍니다.

성실하고 꾸준하며, 반복적인 일을 자동화하는 것을 좋아합니다. 스크립트로 더 잘할 수 있는 일이 있다면, 스크립트를 작성합니다.`,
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
          en: 'Tau Sigma National Honor Society\nCoursework: AI, Data Mining, Database Design, Software Engineering, Software Architecture and Design',
          ko: 'Tau Sigma National Honor Society 회원\n수강과목: 인공지능, 데이터마이닝, 데이터베이스 설계, 소프트웨어 공학, 소프트웨어 아키텍처 및 설계',
        },
      },
      {
        school: { en: 'Central Piedmont Community College', ko: 'Central Piedmont Community College' },
        degree: { en: 'Associate in Arts', ko: '준학사 (인문계)' },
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
          ko: '상대평가 최상위권 · 학과 학생회장 · 우등 졸업 · 총장상 수상',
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
        bullets: {
          en: [
            'Developed a feature to collect health prediction data from the National Health Insurance Service using the company\'s API service and Playwright-based web scraping; processed results into JSON responses.',
            'Built a Svelte frontend and Python FastAPI backend; designed and implemented RESTful endpoints for health information integration.',
            'Leveraged Claude Code across both projects to improve development productivity, code implementation, and refactoring.',
            'Managed task progress and issues via Jira; collaborated through GitHub code reviews.',
          ],
          ko: [
            '사각 API 서비스에 건강보험공단 데이터를 활용해 건강 예측 정보를 수집하는 기능을 개발했습니다. Playwright로 데이터를 추출하고 JSON 형태로 가공해 응답하는 기능을 구현했습니다.',
            'Svelte 기반 프론트엔드와 Python FastAPI 기반 백엔드를 개발하고, RESTful 엔드포인트를 설계·구현하여 서비스 내 건강정보 연동 기능을 담당했습니다.',
            '두 프로젝트 모두 Claude Code를 활용해 개발 생산성을 향상시키고 코드 구현 및 리팩토링 업무를 수행했습니다.',
            'Jira로 업무 진행 상황과 이슈를 관리하고, GitHub 코드 리뷰 기반 협업을 수행했습니다.',
          ],
        },
        tech: ['Svelte', 'FastAPI', 'Python', 'Playwright', 'RESTful API', 'Jira', 'GitHub'],
      },
      {
        company: 'Text Analytics Lab, UNC Charlotte',
        role: { en: 'Graduate Researcher', ko: '대학원 연구원' },
        type: 'research' as const,
        period: { en: 'Aug 2024 – May 2025', ko: '2024년 8월 – 2025년 5월' },
        location: { en: 'Charlotte, NC, USA', ko: '미국 노스캐롤라이나주 샬럿' },
        bullets: {
          en: [
            'Conducted experiments to group and classify student challenges in a Software Engineering course using NLP techniques.',
            'Manually annotated student survey data to create labels for supervised learning.',
            'Collaborated with researchers to discuss labeling criteria and construct a consensus dataset.',
            'Compared unsupervised clustering (K-Means, Spectral Clustering, Affinity Propagation) with supervised BERT-based models (BERT, DistilBERT).',
            'Thesis: "A Comparative Study of Clustering and BERT-Based Classification Methods for Short-Text Reflections Analysis"',
          ],
          ko: [
            'NLP 기법을 활용해 소프트웨어 공학 수업 학생들의 어려움을 그룹화하고 분류하는 실험을 수행했습니다.',
            '지도 학습을 위한 레이블 생성을 위해 학생 설문 데이터를 직접 어노테이션했습니다.',
            '연구원들과 협력하여 레이블링 기준을 논의하고 합의 데이터셋을 구축했습니다.',
            '비지도 클러스터링(K-Means, Spectral Clustering, Affinity Propagation)과 BERT 기반 지도 분류(BERT, DistilBERT)의 성능을 비교했습니다.',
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
        bullets: {
          en: [
            'Prepared and reviewed course materials; assisted students with troubleshooting and coding questions.',
            'Graded assignments and exams, and supervised exams.',
            'Provided guidance and feedback to students on their challenges.',
          ],
          ko: [
            '강의 자료를 준비·검토하고, 학생들의 문제 해결 및 코딩 질문을 지원했습니다.',
            '과제 및 시험을 채점하고 시험을 감독했습니다.',
            '학생들의 어려움에 대해 지도와 피드백을 제공했습니다.',
          ],
        },
        tech: ['Python', 'MySQL', 'FastAPI', 'GitHub', 'Linux', 'PyCharm'],
      },
      {
        company: { en: 'CM Soft', ko: '천명소프트' },
        role: { en: 'Program Developer · Freelance', ko: '프로그램 개발자 · 프리랜서' },
        period: { en: 'Aug 2019 – Jun 2020', ko: '2019년 8월 – 2020년 6월' },
        location: { en: 'South Korea · On-site', ko: '한국 · 현장근무' },
        bullets: {
          en: [
            'Participated in the IFRS 16 (international accounting standards) application project for the NH NongHyup Bank fixed asset system.',
            'Developed lease contract change and inquiry functions for 4 organizations using Pro*C backend logic and myBuilder (UI development tool).',
            'Gained hands-on experience in financial business processes and data handling workflows.',
          ],
          ko: [
            'NH농협은행 고정자산 시스템 고도화 프로젝트에 이은 IFRS 16(국제회계기준) 적용 프로젝트에 참여했습니다.',
            'Pro*C 기반 백엔드 로직과 myBuilder(UI 개발 도구) 기반 화면 기능을 구현하며 4개 조직의 임대계약 변경 및 조회 기능을 개발했습니다.',
            '금융 업무 프로세스 및 데이터 처리 흐름을 이해하고 실무 개발 경험을 쌓았습니다.',
          ],
        },
        tech: ['Pro*C', 'myBuilder', 'Linux', 'Oracle'],
      },
      {
        company: { en: 'Zion Solution', ko: '시온솔루션(주)' },
        role: { en: 'Program Developer · Full-time', ko: '프로그램 개발자 · 정규직' },
        period: { en: 'Sep 2018 – May 2019', ko: '2018년 9월 – 2019년 5월' },
        location: { en: 'South Korea · On-site', ko: '한국 · 현장근무' },
        bullets: {
          en: [
            'Participated in the NH NongHyup Bank fixed asset system upgrade project, migrating from Informix to Tibero database.',
            'Designed and implemented ETL shell scripts for data extraction, transformation, and loading, achieving a 20% reduction in conversion time.',
            'Handled pre-processing and testing for varying data formats.',
            'Designed and managed database schemas using ERwin Data Modeler, overseeing ~50 tables per business unit.',
          ],
          ko: [
            'NH농협은행 고정자산 시스템 고도화 프로젝트에 참여하여 Informix 기반 데이터베이스를 Tibero 데이터베이스로 전환하는 업무를 수행했습니다.',
            '데이터 추출, 변환, 적재 과정을 자동화하기 위한 Shell 스크립트를 설계·구현하여 데이터 전환 시간을 약 20% 단축했습니다.',
            '다양한 데이터 형식에 대한 처리 및 테스트를 수행했습니다.',
            'ERwin Data Modeler를 활용해 사업체별 약 50개의 테이블을 관리하며 데이터베이스 스키마를 설계·운영했습니다.',
          ],
        },
        tech: ['Linux', 'Shell scripting', 'UNIX', 'Tibero', 'Informix', 'ERwin'],
      },
      {
        company: { en: 'KBNS System', ko: '한국비앤에스시스템(주)' },
        role: { en: 'Program Developer · Full-time', ko: '프로그램 개발자 · 정규직' },
        period: { en: 'Jan 2015 – Jun 2015', ko: '2015년 1월 – 2015년 6월' },
        location: { en: 'South Korea · On-site', ko: '한국 · 현장근무' },
        bullets: {
          en: [
            'Participated in the Hana-Foreign Exchange Card merger project, converting Foreign Exchange Card data to match the Hana Card database structure.',
            'Implemented data extraction, transformation, and loading processes using shell scripts.',
            'Wrote CTL files based on table schemas; monitored batch execution and analyzed and resolved errors.',
            'Performed repeated pre-launch testing and data validation to ensure data integrity.',
          ],
          ko: [
            '하나외환카드 합병 프로젝트에 참여하여 외환카드 데이터를 하나카드 데이터베이스 구조에 맞게 전환하는 업무를 수행했습니다.',
            'Shell 스크립트를 활용해 데이터 추출, 변환, 적재 프로세스를 구현했습니다.',
            '테이블 스키마 기반 CTL 파일을 작성하고, 배치 실행 및 모니터링 과정에서 발생한 오류를 분석·조치했습니다.',
            '오픈 전 반복 테스트 및 데이터 검증 작업을 수행하며 데이터 정합성을 확인했습니다.',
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
          en: 'Ground-up rebuild of nextlevelvalet.com — replacing a legacy WordPress site with a custom Next.js application.\n\nBuilt a full public marketing site across 4 Texas markets plus a protected admin dashboard covering quotes, blog (TipTap editor), clients, staff, reviews, and traffic analytics.\n\nIncludes 301 redirects for all legacy WordPress URLs, dynamic sitemap, and OpenGraph metadata.',
          ko: 'nextlevelvalet.com의 WordPress 레거시 사이트를 Next.js로 완전 재구축했습니다.\n\n텍사스 4개 지역 마케팅 페이지와 견적 관리, 블로그 에디터(TipTap), 클라이언트, 직원, 리뷰, 트래픽 분석을 포함한 관리자 대시보드를 개발했습니다.\n\n기존 WordPress URL 301 리다이렉트, 동적 사이트맵, OpenGraph 메타데이터도 구현했습니다.',
        },
        tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Resend', 'Cloudflare Turnstile', 'TipTap', 'Recharts', 'Vercel'],
        github: 'https://github.com/Eunyoungkim0/nextlevelvalet',
        demo: 'https://nextlevelvalet.vercel.app',
        video: '',
        image: '',
      },
      {
        name: 'Student Reflection Analysis',
        type: 'school' as const,
        course: { en: 'Graduate Research · UNC Charlotte', ko: '대학원 연구 · UNC Charlotte' },
        period: { en: 'Aug 2024 – May 2025', ko: '2024년 8월 – 2025년 5월' },
        description: {
          en: 'A Streamlit-based research tool for analyzing student reflection data using NLP.\n\nProvides three tabs:\n· Introduction\n· Clustering — K-Means, Spectral, Affinity Propagation with TF-IDF / BERT / SBERT / RoBERTa / DistilBERT embeddings and configurable distance metrics\n· BERT-Based Transformer Models — BERT, RoBERTa, DistilBERT fine-tuning with k-fold cross-validation\n\nOutputs evaluation metrics (Silhouette Score, NMI, Purity, F1) and confusion matrices.',
          ko: '학생 성찰 데이터를 NLP로 분석하는 Streamlit 기반 연구 도구입니다.\n\n세 개의 탭으로 구성:\n· 소개\n· 클러스터링 — K-Means, Spectral, Affinity Propagation; TF-IDF / BERT / SBERT / RoBERTa / DistilBERT 임베딩; 거리 메트릭 선택\n· BERT 기반 트랜스포머 — BERT, RoBERTa, DistilBERT 파인튜닝; k-fold 교차검증\n\nSilhouette Score, NMI, Purity, F1 등 평가 지표와 혼동 행렬을 자동 출력합니다.',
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
          en: 'Four end-to-end data mining projects covering core techniques:\n\n(1) EDA — customer purchasing patterns in NYC coffee sales by time of day and season\n(2) Classification — correlations between music preferences and self-reported mental health outcomes\n(3) Regression — predicting used car prices using linear regression (model, year, mileage, color, accident history, prior owners)\n(4) Clustering — customer personality segmentation by demographics to identify product preferences and shopping behavior',
          ko: '데이터 마이닝 핵심 기법을 각각 적용한 4개 프로젝트:\n\n(1) 탐색적 데이터 분석 — 뉴욕 커피 매장 고객의 시간대·계절별 구매 패턴 분석\n(2) 분류 — 음악 취향과 자가 보고 정신건강 지표 간 상관관계 분석\n(3) 회귀 — 선형 회귀를 활용한 중고차 가격 예측 (차종, 연식, 주행거리, 색상, 사고 이력, 소유자 수)\n(4) 클러스터링 — 인구통계 기반 고객 성격 세분화 및 상품 선호도·구매 채널 분석',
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
          en: 'A personal budget tracking app where users input monthly budgets and track expenses in real time.\n\nDisplays spending breakdowns by category through charts to help users visualize financial habits.\n\nIncludes user authentication, data security, and server deployment via nginx.',
          ko: '월별 예산을 입력하고 지출을 실시간으로 추적하는 개인 예산 관리 애플리케이션입니다.\n\n카테고리별 지출 비율을 차트로 시각화하여 소비 패턴 파악을 돕습니다.\n\n사용자 인증, 데이터 보안, nginx 기반 서버 배포를 구현했습니다.',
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
          en: 'A RESTful API backend for a restaurant ordering and management system, built with FastAPI and MySQL.\n\nFeatures: menu and ingredient management, order processing with detail tracking, payment handling, promo codes, reviews, and user/guest authentication.\n\nDeveloped using a layered architecture (routers, controllers, schemas, models) with automated testing via pytest.',
          ko: 'FastAPI와 MySQL로 구현한 레스토랑 주문·관리 시스템의 RESTful API 백엔드입니다.\n\n메뉴·재료 관리, 주문·결제 처리, 프로모션 코드, 리뷰, 사용자/게스트 인증 기능을 제공합니다.\n\n라우터·컨트롤러·스키마·모델의 계층형 아키텍처로 설계하고, pytest로 자동화 테스트를 구현했습니다.',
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
          en: 'A web application designed to enhance learning and facilitate student-instructor collaboration.\n\nStudent features: course enrollment, note/quiz sharing, study groups, and automatic meeting time recommendations based on collective availability.\n\nInstructor features: monitor student progress, answer questions, and manage community content.',
          ko: '학습 경험 향상과 학생-교수 간 소통·협업을 위해 개발한 웹 애플리케이션입니다.\n\n학생 기능: 강좌 등록, 노트·퀴즈 공유, 스터디 그룹 생성, 가용 시간 기반 자동 미팅 시간 추천.\n\n교수/조교 기능: 학생 진도 모니터링, 질문 답변, 커뮤니티 콘텐츠 관리.',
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
        emoji: '🎬',
        name: { en: 'YouTube', ko: '유튜브' },
        description: {
          en: 'Running a YouTube channel (@Silverstelle) with study-abroad guides and Charlotte vlogs — started because useful info was scattered everywhere, and there were almost no Koreans around to ask.',
          ko: '유학 준비 정보가 여기저기 흩어져 있어서 한곳에 모아 영상으로 만들기 시작했습니다. NC 샬럿에 한국인이 거의 없어서 현지 생활 브이로그도 함께 올리고 있습니다. (@Silverstelle)',
        },
        link: 'https://www.youtube.com/@Silverstelle',
      },
      {
        emoji: '🍳',
        name: { en: 'Cooking', ko: '요리' },
        images: [
          '/strawberry_1.jpeg',
          '/strawberry_2.JPG',
          '/strawberry_3.jpeg',
          '/strawberry_4.jpeg',
          '/strawberry_5.JPG',
        ],
        description: {
          en: 'Love making things from scratch — oxtail soup means buying the oxtail; Thai Poo Pad Pong Curry means sourcing real Thai chili paste. Recently picked strawberries at a farm and made jam. Receipts below.',
          ko: '먹고 싶은 게 생기면 직접 만들어 먹습니다. 꼬리곰탕이 먹고 싶으면 소꼬리를 사와서 끓이고, 푸팟퐁커리가 먹고 싶으면 타이칠리페이스트를 구해서 직접 만들어 먹습니다. 딸기 농장에서 딸기를 직접 캐와서 잼도 만들었어요. 증거 사진 첨부합니다.',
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
