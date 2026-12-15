
import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "pt" | "es";

type Translations = {
  [key: string]: {
    [key in Language]: string;
  };
};

// Define all translations here
const translations: Translations = {
openGovInsightsDesc: {
  en: "An open-source platform that centralizes, analyzes, and visualizes public government data, making transparency information more accessible through interactive dashboards and modern web technologies.",
  pt: "Uma plataforma open source que centraliza, analisa e visualiza dados públicos governamentais, tornando as informações de transparência mais acessíveis por meio de dashboards interativos e tecnologias web modernas.",
  es: "Una plataforma de código abierto que centraliza, analiza y visualiza datos públicos gubernamentales, haciendo que la información de transparencia sea más accesible mediante paneles interactivos y tecnologías web modernas."
},
potiSaudeDesc: {
  en: "A healthcare management platform developed for a public university clinic to digitalize patient records and streamline clinical workflows. Created from the vision of a medical student, the system aims to improve patient management and automate processes that were previously handled manually.",
  pt: "Uma plataforma de gestão em saúde desenvolvida para a clínica de uma universidade pública, com o objetivo de digitalizar prontuários e otimizar os fluxos clínicos. Criado a partir da iniciativa de um estudante de Medicina, o sistema busca melhorar o gerenciamento de pacientes e automatizar processos que antes eram realizados manualmente.",
  es: "Una plataforma de gestión sanitaria desarrollada para la clínica de una universidad pública, con el objetivo de digitalizar historiales clínicos y optimizar los flujos de trabajo. Creada a partir de la iniciativa de un estudiante de Medicina, el sistema busca mejorar la gestión de pacientes y automatizar procesos que antes se realizaban de forma manual."
},
prefeituraEtlDesc: {
  en: "A government-focused ETL platform designed to support the migration of legacy databases to modern data systems. The project provides an accessible and adaptable solution for data extraction, transformation, and loading, with the potential to leverage generative AI to automate and enhance transformation workflows.",
  pt: "Uma plataforma de ETL voltada ao setor público, desenvolvida para apoiar a migração de bancos de dados legados para sistemas de dados modernos. O projeto oferece uma solução acessível e adaptável para extração, transformação e carregamento de dados, com potencial para utilizar IA generativa na automação e otimização dos processos de transformação.",
  es: "Una plataforma ETL orientada al sector público, desarrollada para apoyar la migración de bases de datos heredadas hacia sistemas de datos modernos. El proyecto ofrece una solución accesible y adaptable para la extracción, transformación y carga de datos, con potencial para utilizar IA generativa en la automatización y optimización de los procesos de transformación."
},
octoFocusDesc: {
  en: "An AI-powered platform that aggregates data from public service examination sources and transforms it into a personalized study experience. The project helps candidates discover relevant content, organize study materials, and prepare more efficiently through intelligent data processing.",
  pt: "Uma plataforma com IA desenvolvida para coletar dados de diferentes fontes de concursos públicos e transformá-los em uma experiência de estudo personalizada. O projeto auxilia concurseiros a encontrar conteúdos relevantes, organizar materiais de estudo e se preparar de forma mais eficiente por meio do processamento inteligente de dados.",
  es: "Una plataforma impulsada por IA diseñada para recopilar datos de diferentes fuentes de oposiciones y transformarlos en una experiencia de estudio personalizada. El proyecto ayuda a los candidatos a encontrar contenido relevante, organizar materiales de estudio y prepararse de manera más eficiente mediante el procesamiento inteligente de datos."
},
potiUpDesc: {
  en: "A gamified habit-tracking platform designed to help users build and maintain healthy daily routines in an engaging and intuitive way. The project combines habit management, progress tracking, and supportive communities to encourage consistency and long-term personal growth.",
  pt: "Uma plataforma de gamificação de hábitos desenvolvida para ajudar usuários a criar e manter rotinas diárias de forma leve e intuitiva. O projeto combina gerenciamento de hábitos, acompanhamento de progresso e comunidades de apoio para incentivar a consistência e o desenvolvimento pessoal a longo prazo.",
  es: "Una plataforma de gamificación de hábitos diseñada para ayudar a los usuarios a crear y mantener rutinas diarias de forma sencilla e intuitiva. El proyecto combina la gestión de hábitos, el seguimiento del progreso y comunidades de apoyo para fomentar la constancia y el desarrollo personal a largo plazo."
},
languageWorldDesc: {
  en: "A gamified language learning platform that uses interactive 3D environments to create immersive learning experiences. The project helps learners develop language skills through engaging scenarios, real-world interactions, and game-inspired progression.",
  pt: "Uma plataforma gamificada de aprendizado de idiomas que utiliza ambientes 3D interativos para criar experiências imersivas de aprendizagem. O projeto ajuda estudantes a desenvolver habilidades linguísticas por meio de cenários envolventes, interações do mundo real e progressão inspirada em jogos.",
  es: "Una plataforma gamificada de aprendizaje de idiomas que utiliza entornos 3D interactivos para crear experiencias de aprendizaje inmersivas. El proyecto ayuda a los estudiantes a desarrollar habilidades lingüísticas mediante escenarios atractivos, interacciones del mundo real y una progresión inspirada en los videojuegos."
},
  openSourceProject:{
  en: "Open Source Project",
  pt: "Projeto Open Source",
  es: "Proyecto de Código Abierto"
  },
  corporateProject: {
  en: "Corporate Project",
  pt: "Projeto Coorporativo",
  es: "Proyecto Corporativo"
  },
  
  microsaasIdeas: {
  en: "Micro-SaaS Ideas",
  pt: "Ideias de Micro-SaaS",
  es: "Ideas de Micro-SaaS"
  },
    fullStackJunior: {
    en: "Full Stack Developer Junior",
    pt: "Desenvolvedor Full Stack Júnior",
    es: "Desarrollador Full Stack Junior"
  },
dunnasDesc: {
  en: "Worked as a Junior Software Developer at Dunnas Tecnologia e Consultoria, allocated to the Evertec Brasil team. Developed and customized enterprise banking solutions for multiple financial clients using Java, JavaFX, and SQL Server. Responsibilities included implementing business rules, enhancing enterprise applications, developing database functionalities, and working with complex SQL queries and stored procedures to support transactional and financial processes. Also contributed to system integration activities and collaborated in agile teams throughout the software development lifecycle using Scrum.",
  pt: "Atuei como Desenvolvedor de Software Júnior na Dunnas Tecnologia e Consultoria, alocado na equipe da Evertec Brasil. Desenvolvi e customizei soluções bancárias corporativas para diversos clientes financeiros utilizando Java, JavaFX e SQL Server. Minhas responsabilidades incluíam implementar regras de negócio, aprimorar aplicações corporativas, desenvolver funcionalidades de banco de dados e trabalhar com consultas SQL complexas e stored procedures para suportar processos transacionais e financeiros. Também contribuí para atividades de integração de sistemas e colaborei em equipes ágeis ao longo do ciclo de vida do desenvolvimento de software utilizando Scrum.",
  es: "Trabajé como Desarrollador de Software Junior en Dunnas Tecnologia e Consultoria, asignado al equipo de Evertec Brasil. Desarrollé y personalicé soluciones bancarias empresariales para múltiples clientes financieros utilizando Java, JavaFX y SQL Server. Mis responsabilidades incluían implementar reglas de negocio, mejorar aplicaciones empresariales, desarrollar funcionalidades de bases de datos y trabajar con consultas SQL complejas y procedimientos almacenados para respaldar procesos transaccionales y financieros. También contribuí a actividades de integración de sistemas y colaboré en equipos ágiles a lo largo del ciclo de vida del desarrollo de software utilizando Scrum."  
},

  // About section
  aboutMe: {
    en: "About Me",
    pt: "Sobre Mim",
    es: "Sobre Mí"
  },
AcessUrl: {
  en: "View Project",
  pt: "Ver Projeto",
  es: "Ver Proyecto"
},
viewCertificate: {
  en: "View Certificate",
  pt: "Ver Certificado",
  es: "Ver Certificado"
},

dataengineer: {
  en: "Data Engineer",
  pt: "Engenheiro de Dados",
  es: "Ingeniero de Datos"
},

currentlyLearning: {
  en: "Currently Learning",
  pt: "Atualmente Aprendendo",
  es: "Actualmente Aprendiendo"
},
cloudanddevops: {
  en: "Cloud & DevOps",
  pt: "Nuvem e DevOps",
  es: "Nube y DevOps",
},

backendandintegration: {
  en: "Backend & Integration",
  pt: "Backend e Integração",
  es: "Backend e Integración",
},

systemintegration:{
  en: "System Integration",
  pt: "Integração de Sistemas",
  es: "Integración de Sistemas"
},

workflowautomation: {
  en: "Workflow Automation",
  pt: "Automação de Fluxos de Trabalho",
  es: "Automatización de Flujos de Trabajo"
},
dataintegration:{
  en: "Data Integration",
  pt: "Integração de Dados",
  es: "Integración de Datos",
},
datamigration:{
  en:"Data Migration",
  pt: "Migração de Dados",
  es: "Migración de Datos",
},
viewRepository: {
  en: "Source Code",
  pt: "Código Fonte",
  es: "Código Fuente"
},

previewVideo: {
  en: "Preview Video",
  pt: "Vídeo de Demonstração",
  es: "Video de Demostración"
},

aboutText: {
  en: "Backend Software Engineer with a background in Computer Science and hands-on experience building enterprise applications, backend services, and data-driven solutions. Experienced in Java, Spring Boot, Python, SQL, REST APIs, and relational databases, with additional experience in ETL pipelines, data integration, and AWS cloud services. I also explore AI engineering through the development of AI-powered applications, intelligent automation, and generative AI integrations. Passionate about designing reliable software, solving complex technical challenges, and building scalable solutions that deliver real business value.",

  pt: "Engenheiro de Software Backend, bacharel em Ciência da Computação, com experiência prática no desenvolvimento de aplicações corporativas, serviços backend e soluções orientadas a dados. Possuo experiência com Java, Spring Boot, Python, SQL, APIs REST e bancos de dados relacionais, além de atuação em pipelines ETL, integração de dados e serviços de computação em nuvem da AWS. Também exploro engenharia de inteligência artificial por meio do desenvolvimento de aplicações com IA, automação inteligente e integração de IA generativa. Tenho interesse em projetar sistemas confiáveis, resolver desafios técnicos complexos e construir soluções escaláveis que gerem valor real para os negócios.",

  es: "Ingeniero de Software Backend, graduado en Ciencias de la Computación, con experiencia práctica en el desarrollo de aplicaciones empresariales, servicios backend y soluciones basadas en datos. Tengo experiencia con Java, Spring Boot, Python, SQL, APIs REST y bases de datos relacionales, además de experiencia en pipelines ETL, integración de datos y servicios de computación en la nube de AWS. También exploro la ingeniería de inteligencia artificial mediante el desarrollo de aplicaciones con IA, automatización inteligente e integración de IA generativa. Me interesa diseñar sistemas confiables, resolver desafíos técnicos complejos y construir soluciones escalables que generen valor real para los negocios."
},
degree: {
  en: "B.Sc. in Computer Science",
  pt: "Bacharel em Ciência da Computação",
  es: "Grado en Ciencias de la Computación"
},
descricao:{
  en: "Building scalable web applications, data pipelines and AI-powered \n integrations using modern technologies.",
  pt: "Construindo aplicações web escaláveis, pipelines de dados e \n integrações com IA utilizando tecnologias modernas.",
  es: "Construyendo aplicaciones web escalables, pipelines de datos e \n integraciones con IA utilizando tecnologías modernas."
},
  location: {
    en: "Brazil | Open to Remote Work",
    pt: "Brasil | Disponível para trabalho remoto",
    es: "Brasil | Disponible para oportunidades remotas"
  },
  downloadResume: {
    en: "Resume",
    pt: "Currículo",
    es: "Currículum"
  },
  // Common sections
  skills: {
    en: "Skills",
    pt: "Habilidades",
    es: "Habilidades"
  },
  experience: {
    en: "Experience",
    pt: "Experiência",
    es: "Experiencia"
  },
  project: {
    en: "Projects",
    pt: "Projetos",
    es: "Proyectos"
  },
  certifications: {
    en: "Certifications",
    pt: "Certificações",
    es: "Certificaciones"
  },
  contact: {
    en: "Contact",
    pt: "Contato",
    es: "Contacto"
  },
  title:{
    en: "Backend Software Engineer",
    pt: "Engenheiro de Software Backend",
    es: "Ingeniero de Software Backend"
  },
  // Skill levels
  advanced: {
    en: "Advanced",
    pt: "Avançado",
    es: "Avanzado"
  },
  intermediate: {
    en: "Intermediate",
    pt: "Intermediário",
    es: "Intermedio"
  },  
  fullStackIntern: {
    en: "Full Stack Developer Intern",
    pt: "Estagiário Desenvolvedor Full Stack",
    es: "Practicante Desarrollador Full Stack"
  },
  prefeitura: {
    en: "Prefeitura de Mossoró",
    pt: "Prefeitura de Mossoró",
    es: "Ayuntamiento de Mossoró"
  },
  ongoing: {
    en: "Ongoing",
    pt: "Em andamento",
    es: "En curso"
  },

programmingLanguages: {
  en: "Core Technologies",
  pt: "Tecnologias Principais",
  es: "Tecnologías Principales"
},
frameworks: {
  en: "Backend Development",
  pt: "Desenvolvimento Backend",
  es: "Desarrollo Backend"
},
frontend: {
  en: "Frontend Development",
  pt: "Desenvolvimento Frontend",
  es: "Desarrollo Frontend"
},
  databases: {
    en: "Databases",
    pt: "Bancos de Dados",
    es: "Bases de Datos"
  },
tools: {
  en: "Integrations and AI",
  pt: "Integrações e IA",
  es: "Integraciones e IA"
},
  Java: {
    en: "Java",
    pt: "Java",
    es: "Java"
  },
  Spring: {
    en: "Spring",
    pt: "Spring",
    es: "Spring"
  },
  "SQL Server": {
    en: "SQL Server",
    pt: "SQL Server",
    es: "SQL Server"
  }
,

  volunteerDeveloper: {
    en: "Volunteer Developer",
    pt: "Desenvolvedor Voluntário",
    es: "Desarrollador Voluntario"
  },
  languageLearningApp: {
    en: "Language Learning AI App",
    pt: "App de IA para Aprendizado de Idiomas",
    es: "Aplicación de IA para Aprendizaje de Idiomas"
  },
  current:{
    en: "Current",
    pt: "Atual",
    es: "Actual"
  },
  completed: {
    en: "Completed",
    pt: "Concluído",
    es: "Completado"
  },
languageLearningAppDesc: {
  en: "Development of an English learning application using Flutter and Firebase. Integration of artificial intelligence to personalize the user experience. Hands-on experience with mobile development and API integrations.",
  
  pt: "Desenvolvimento de aplicativo de aprendizado de inglês com Flutter e Firebase. Integração de inteligência artificial para personalização da experiência do usuário. Experiência prática com desenvolvimento mobile e integração de APIs.",
  
  es: "Desarrollo de una aplicación de aprendizaje de inglés utilizando Flutter y Firebase. Integración de inteligencia artificial para personalizar la experiencia del usuario. Experiencia práctica en desarrollo móvil e integración de APIs."
},
  intern: {
    en: "Intern",
    pt: "Estagiário",
    es: "Practicante"
  },
  compassUol: {
    en: "Compass UOL",
    pt: "Compass UOL",
    es: "Compass UOL"
  },

  volunteerInstructor: {
    en: "Volunteer Instructor",
    pt: "Instrutor Voluntário",
    es: "Instructor Voluntario"
  },
  universityCourses: {
    en: "University Courses",
    pt: "Cursos Universitários",
    es: "Cursos Universitarios"
  },


skillsDescription: {
  en: "Technologies and tools I use to build backend systems, data solutions, AI-powered applications, and scalable web platforms.",
  pt: "Tecnologias e ferramentas que utilizo para desenvolver sistemas backend, soluções de dados, aplicações com IA e plataformas web escaláveis.",
  es: "Tecnologías y herramientas que utilizo para desarrollar sistemas backend, soluciones de datos, aplicaciones con IA y plataformas web escalables."
},

backendEngineering: {
  en: "Backend & Software Engineering",
  pt: "Engenharia de Software & Backend",
  es: "Ingeniería de Software & Backend"
},

dataEngineering: {
  en: "Data Engineering & Analytics",
  pt: "Engenharia de Dados & Analytics",
  es: "Ingeniería de Datos & Analytics"
},

aiEngineering: {
  en: "AI Engineering & Automation",
  pt: "Engenharia de IA & Automação",
  es: "Ingeniería de IA & Automatización"
},

frontendDevelopment: {
  en: "Frontend Development",
  pt: "Desenvolvimento Frontend",
  es: "Desarrollo Frontend"
},

cloudDevOps: {
  en: "Cloud & DevOps",
  pt: "Cloud & DevOps",
  es: "Cloud & DevOps"
},
  // Certifications
  awsCloudPractitioner: {
    en: "AWS Cloud Practitioner – Amazon Web Services (2024)",
    pt: "AWS Cloud Practitioner – Amazon Web Services (2024)",
    es: "AWS Cloud Practitioner – Amazon Web Services (2024)"
  },
  aiAssisted: {
    en: "AI-Assisted Certified Professional – Compass UOL (2024)",
    pt: "Profissional Certificado em Assistência por IA – Compass UOL (2024)",
    es: "Profesional Certificado en Asistencia de IA – Compass UOL (2024)"
  },
  genAiCertification: {
    en: "Gen AI Technical Certification – Compass UOL (2024)",
    pt: "Certificação Técnica em IA Generativa – Compass UOL (2024)",
    es: "Certificación Técnica en IA Generativa – Compass UOL (2024)"
  },
  // Contact section
  getInTouch: {
    en: "Get in touch",
    pt: "Entre em contato",
    es: "Ponte en contacto"
  },
  name: {
    en: "Name",
    pt: "Nome",
    es: "Nombre"
  },
  email: {
    en: "Email",
    pt: "Email",
    es: "Correo electrónico"
  },
  message: {
    en: "Message",
    pt: "Mensagem",
    es: "Mensaje"
  },
  sendMessage: {
    en: "Send Message",
    pt: "Enviar Mensagem",
    es: "Enviar Mensaje"
  },
  connectWithMe: {
    en: "Connect with me",
    pt: "Conecte-se comigo",
    es: "Conéctate conmigo"
  },
  personalProjects: {
    en: "Personal Projects",
    pt: "Projetos Pessoais",
    es: "Proyectos Personales"
  },
  octofocusTitle: {
    en: "OctoFocus",
    pt: "OctoFocus",
    es: "OctoFocus"
  },
 tinaTitle: {
    en: "Tina AI",
    pt: "Tina AI",
    es: "Tina AI"
  },
  voxlyaiTitle: {
    en: "Voxly AI",
    pt: "Voxly AI",
    es: "Voxly AI"
  },
  industrialvisionaiTitle: {
    en: "Industrial Vision AI",
    pt: "Industrial Vision AI",
    es: "Industrial Vision AI"
  },
  voxlyaiDesc: {
    en: "Voxly AI is an AI-powered language learning platform designed to help users improve their English communication skills through interactive conversations, guided practice, and real-world scenarios. It combines personalized learning paths, contextual exercises, and AI-driven interactions to create a more engaging and practical language learning experience.",
    pt: "Voxly AI é uma plataforma de aprendizado de idiomas baseada em inteligência artificial, desenvolvida para ajudar usuários a aprimorar suas habilidades de comunicação em inglês por meio de conversas interativas, práticas guiadas e simulações de situações reais. Combina trilhas de aprendizado personalizadas, exercícios contextualizados e interações com IA para proporcionar uma experiência de aprendizagem mais prática e envolvente.",
    es: "Voxly AI es una plataforma de aprendizaje de idiomas basada en inteligencia artificial, diseñada para ayudar a los usuarios a mejorar sus habilidades de comunicación en inglés mediante conversaciones interactivas, prácticas guiadas y simulaciones de situaciones reales. Combina rutas de aprendizaje personalizadas, ejercicios contextualizados e interacciones con IA para ofrecer una experiencia de aprendizaje más práctica y atractiva."
  },

  industrialvisionaiDesc: {
    en: "Industrial Vision AI is a computer vision project focused on automated visual inspection and industrial anomaly detection. It explores machine learning techniques to identify product defects from image data, supporting quality control and more consistent inspection processes. The project emphasizes modular inference pipelines, automated testing, and practical applications of AI in manufacturing.",
    pt: "Industrial Vision AI é um projeto de visão computacional voltado à inspeção visual automatizada e à detecção de anomalias industriais. Explora técnicas de aprendizado de máquina para identificar defeitos em produtos a partir de imagens, contribuindo para o controle de qualidade e processos de inspeção mais consistentes. O projeto enfatiza pipelines modulares de inferência, testes automatizados e aplicações práticas de IA na manufatura.",
    es: "Industrial Vision AI es un proyecto de visión por computadora enfocado en la inspección visual automatizada y la detección de anomalías industriales. Explora técnicas de aprendizaje automático para identificar defectos en productos a partir de imágenes, contribuyendo al control de calidad y a procesos de inspección más consistentes. El proyecto se centra en pipelines modulares de inferencia, pruebas automatizadas y aplicaciones prácticas de IA en la manufactura."
  },

  octofocusDesc: {
    en: "OctoFocus is a platform designed to centralize academic and professional opportunities, including scholarships, courses, competitions, and internships. It combines opportunity discovery, personalized recommendations, and career management tools to help users organize their development journey, manage applications, and make informed decisions about their professional growth.",
    pt: "OctoFocus é uma plataforma desenvolvida para centralizar oportunidades acadêmicas e profissionais, incluindo bolsas de estudo, cursos, concursos e estágios. Combina descoberta de oportunidades, recomendações personalizadas e ferramentas de gestão de carreira para ajudar usuários a organizar sua trajetória de desenvolvimento, acompanhar candidaturas e tomar decisões mais informadas sobre seu crescimento profissional.",
    es: "OctoFocus es una plataforma diseñada para centralizar oportunidades académicas y profesionales, incluyendo becas, cursos, concursos y prácticas profesionales. Combina el descubrimiento de oportunidades, recomendaciones personalizadas y herramientas de gestión de carrera para ayudar a los usuarios a organizar su trayectoria de desarrollo, gestionar postulaciones y tomar decisiones más informadas sobre su crecimiento profesional."
  },

  tinaDesc: {
    en: "Tina AI is an AI-powered social media intelligence and automation project designed to streamline content management and support audience growth. It integrates social media data collection, performance analysis, and AI-assisted content strategies to help creators understand engagement patterns, identify growth opportunities, and make data-driven decisions about their online presence.",
    pt: "Tina AI é um projeto de inteligência e automação para redes sociais baseado em IA, desenvolvido para simplificar a gestão de conteúdo e apoiar o crescimento de audiências. Integra coleta de dados de redes sociais, análise de desempenho e estratégias de conteúdo assistidas por IA para ajudar criadores a compreender padrões de engajamento, identificar oportunidades de crescimento e tomar decisões orientadas por dados sobre sua presença digital.",
    es: "Tina AI es un proyecto de inteligencia y automatización para redes sociales basado en IA, desarrollado para simplificar la gestión de contenidos y apoyar el crecimiento de audiencias. Integra la recopilación de datos de redes sociales, el análisis de rendimiento y estrategias de contenido asistidas por IA para ayudar a los creadores a comprender patrones de interacción, identificar oportunidades de crecimiento y tomar decisiones basadas en datos sobre su presencia digital."
  },
  personalProject: {
    en: "Personal Project",
    pt: "Projeto Pessoal",
    es: "Proyecto Personal"
  },


  // Personal Projects - General
  personalProjectsDescription: {
    en: "A collection of projects exploring software engineering, artificial intelligence, and data engineering through application development, intelligent automation, and data-driven solutions.",
    pt: "Uma coleção de projetos que exploram engenharia de software, inteligência artificial e engenharia de dados por meio do desenvolvimento de aplicações, automação inteligente e soluções orientadas por dados.",
    es: "Una colección de proyectos que exploran la ingeniería de software, la inteligencia artificial y la ingeniería de datos mediante el desarrollo de aplicaciones, la automatización inteligente y soluciones basadas en datos."
  },

  technicalHighlights: {
    en: "Technical Highlights",
    pt: "Destaques Técnicos",
    es: "Aspectos Técnicos Destacados"
  },

  technologies: {
    en: "Technologies & Tools",
    pt: "Tecnologias e Ferramentas",
    es: "Tecnologías y Herramientas"
  },

  liveDemo: {
    en: "Live Demo",
    pt: "Acessar Aplicação",
    es: "Ver Aplicación"
  },

  sourceCode: {
    en: "Source Code",
    pt: "Código-Fonte",
    es: "Código Fuente"
  },

  // OctoFocus
  octofocusCategory: {
    en: "SaaS · EdTech · Full-Stack",
    pt: "SaaS · EdTech · Full-Stack",
    es: "SaaS · EdTech · Full-Stack"
  },

  octofocusHighlight1: {
    en: "SaaS platform built with Next.js, React, and Supabase.",
    pt: "Plataforma SaaS desenvolvida com Next.js, React e Supabase.",
    es: "Plataforma SaaS desarrollada con Next.js, React y Supabase."
  },

  octofocusHighlight2: {
    en: "Study management, opportunity discovery, and professional development.",
    pt: "Gerenciamento de estudos, descoberta de oportunidades e desenvolvimento profissional.",
    es: "Gestión de estudios, descubrimiento de oportunidades y desarrollo profesional."
  },

  octofocusHighlight3: {
    en: "Data modeling and persistence using PostgreSQL.",
    pt: "Modelagem e persistência de dados utilizando PostgreSQL.",
    es: "Modelado y persistencia de datos mediante PostgreSQL."
  },

  octofocusHighlight4: {
    en: "AI-powered features to support personalized user experiences.",
    pt: "Recursos baseados em IA para oferecer experiências personalizadas.",
    es: "Funcionalidades basadas en IA para ofrecer experiencias personalizadas."
  },

  // Tina AI
  tinaCategory: {
    en: "AI Engineering · Data Analytics · Automation",
    pt: "Engenharia de IA · Análise de Dados · Automação",
    es: "Ingeniería de IA · Análisis de Datos · Automatización"
  },

  tinaHighlight1: {
    en: "Social media data collection and post enrichment using Python and API integrations.",
    pt: "Coleta e enriquecimento de publicações utilizando Python e integrações com APIs.",
    es: "Recopilación y enriquecimiento de publicaciones mediante Python e integraciones con APIs."
  },

  tinaHighlight2: {
    en: "Data processing and organization of social media content.",
    pt: "Processamento e organização de dados de conteúdos das redes sociais.",
    es: "Procesamiento y organización de datos de contenidos de redes sociales."
  },

  tinaHighlight3: {
    en: "Engagement metrics analysis and identification of audience interaction patterns.",
    pt: "Análise de métricas de engajamento e identificação de padrões de interação da audiência.",
    es: "Análisis de métricas de interacción e identificación de patrones de participación de la audiencia."
  },

  tinaHighlight4: {
    en: "Generative AI integration for insights and content strategy recommendations.",
    pt: "Integração de IA generativa para geração de insights e recomendações estratégicas de conteúdo.",
    es: "Integración de IA generativa para generar insights y recomendaciones estratégicas de contenido."
  },

  // Industrial Vision AI
  industrialvisionaiCategory: {
    en: "Computer Vision · Deep Learning · Machine Learning",
    pt: "Visão Computacional · Deep Learning · Machine Learning",
    es: "Visión Artificial · Deep Learning · Machine Learning"
  },

  industrialHighlight1: {
    en: "Modular inference pipeline developed with Python and PyTorch.",
    pt: "Pipeline modular de inferência desenvolvido com Python e PyTorch.",
    es: "Pipeline modular de inferencia desarrollado con Python y PyTorch."
  },

  industrialHighlight2: {
    en: "Computer vision and deep learning techniques for industrial anomaly detection.",
    pt: "Técnicas de visão computacional e deep learning para detecção de anomalias industriais.",
    es: "Técnicas de visión artificial y deep learning para la detección de anomalías industriales."
  },

  industrialHighlight3: {
    en: "Image processing and analysis to identify potentially defective regions.",
    pt: "Processamento e análise de imagens para identificar regiões potencialmente defeituosas.",
    es: "Procesamiento y análisis de imágenes para identificar regiones potencialmente defectuosas."
  },

  industrialHighlight4: {
    en: "Automated testing and API development for inference workflows.",
    pt: "Testes automatizados e desenvolvimento de APIs para os processos de inferência.",
    es: "Pruebas automatizadas y desarrollo de APIs para los procesos de inferencia."
  },

  // Voxly AI
  voxlyCategory: {
    en: "EdTech · Generative AI · Language Learning",
    pt: "EdTech · IA Generativa · Aprendizado de Idiomas",
    es: "EdTech · IA Generativa · Aprendizaje de Idiomas"
  },

  voxlyHighlight1: {
    en: "Web application developed with Next.js, React, and Supabase.",
    pt: "Aplicação web desenvolvida com Next.js, React e Supabase.",
    es: "Aplicación web desarrollada con Next.js, React y Supabase."
  },

  voxlyHighlight2: {
    en: "AI-powered conversational experiences for contextualized language practice.",
    pt: "Experiências conversacionais com IA para prática contextualizada de idiomas.",
    es: "Experiencias conversacionales con IA para la práctica contextualizada de idiomas."
  },

  voxlyHighlight3: {
    en: "Learning content structured around CEFR proficiency levels (A1–C2).",
    pt: "Conteúdos de aprendizagem estruturados conforme os níveis de proficiência do CEFR (A1–C2).",
    es: "Contenidos de aprendizaje estructurados según los niveles de competencia del MCER (A1–C2)."
  },

  voxlyHighlight4: {
    en: "Interactive learning paths, practical exercises, and language development activities.",
    pt: "Trilhas de aprendizagem interativas, exercícios práticos e atividades de desenvolvimento linguístico.",
    es: "Rutas de aprendizaje interactivas, ejercicios prácticos y actividades de desarrollo lingüístico."
  },

  // Prefeitura ETL
  prefeituraEtlTitle: {
    en: "Prefeitura ETL",
    pt: "Prefeitura ETL",
    es: "Prefeitura ETL"
  },

  prefeituraEtlCategory: {
    en: "Data Engineering · ETL · AI Integration",
    pt: "Engenharia de Dados · ETL · Integração de IA",
    es: "Ingeniería de Datos · ETL · Integración de IA"
  },

  prefeituraHighlight1: {
    en: "Web platform developed with React and Django.",
    pt: "Plataforma web desenvolvida com React e Django.",
    es: "Plataforma web desarrollada con React y Django."
  },

  prefeituraHighlight2: {
    en: "Data extraction, transformation, and loading (ETL) workflows.",
    pt: "Fluxos de extração, transformação e carregamento de dados (ETL).",
    es: "Flujos de extracción, transformación y carga de datos (ETL)."
  },

  prefeituraHighlight3: {
    en: "AI-assisted features for data engineering tasks.",
    pt: "Recursos assistidos por IA para tarefas de engenharia de dados.",
    es: "Funcionalidades asistidas por IA para tareas de ingeniería de datos."
  },

  prefeituraHighlight4: {
    en: "Data preparation and migration across different database structures and systems.",
    pt: "Preparação e migração de dados entre diferentes estruturas de bancos de dados e sistemas.",
    es: "Preparación y migración de datos entre diferentes estructuras de bases de datos y sistemas."
  },


experienceDescription: {
  en: "Professional experience in software engineering, backend development, data engineering, and cloud technologies.",
  pt: "Experiência profissional em engenharia de software, desenvolvimento backend, engenharia de dados e tecnologias em nuvem.",
  es: "Experiencia profesional en ingeniería de software, desarrollo backend, ingeniería de datos y tecnologías en la nube."
},

// Dunnas - Data Engineering
dataEngineer: {
  en: "Data Engineer",
  pt: "Engenheiro de Dados",
  es: "Ingeniero de Datos"
},

dunnas: {
  en: "Dunnas Tecnologia e Consultoria",
  pt: "Dunnas Tecnologia e Consultoria",
  es: "Dunnas Tecnologia e Consultoria"
},

dunnasDataPeriod: {
  en: "Aug 2026 – Sep 2026",
  pt: "Ago. 2026 – Set. 2026",
  es: "Ago. 2026 – Sep. 2026"
},

dunnasDataDesc: {
  en: "- Worked on an SAP data engineering project involving ETL processes and data integration using SAP Data Services and SAP BW.\n- Supported the extraction, transformation, validation, and modeling of transactional data for analytical use.\n- Contributed to the creation of a semantic data layer for Power BI reporting and business analysis.",

  pt: "- Atuei em um projeto de engenharia de dados com processos ETL e integração de dados utilizando SAP Data Services e SAP BW.\n- Apoiei a extração, transformação, validação e modelagem de dados transacionais para utilização analítica.\n- Contribuí para a construção de uma camada semântica de dados para relatórios e análises no Power BI.",

  es: "- Trabajé en un proyecto de ingeniería de datos con procesos ETL e integración de datos utilizando SAP Data Services y SAP BW.\n- Apoyé la extracción, transformación, validación y modelado de datos transaccionales para su uso analítico.\n- Contribuí a la creación de una capa semántica de datos para informes y análisis en Power BI."
},

// Dunnas - Software Engineering
softwareDeveloper: {
  en: "Junior Software Developer",
  pt: "Desenvolvedor de Software Júnior",
  es: "Desarrollador de Software Junior"
},

dunnasSoftwarePeriod: {
  en: "Jul 2025 – May 2026",
  pt: "Jul. 2025 – Mai. 2026",
  es: "Jul. 2025 – May. 2026"
},

dunnasSoftwareDesc: {
  en: "- Worked at Dunnas Tecnologia e Consultoria, allocated to the Evertec Brasil team, contributing to enterprise banking solutions for more than 10 financial institutions.\n- Implemented and maintained business functionalities using Java, Spring Boot, and SQL Server, supporting banking and transactional workflows.\n- Worked with complex SQL queries, stored procedures, and database operations, including investigations into application behavior and transaction processing.\n- Contributed to CNAB payment processing routines, system integrations, and collaborative development activities using agile practices.",

  pt: "- Atuei na Dunnas Tecnologia e Consultoria, alocado à equipe da Evertec Brasil, contribuindo para soluções bancárias corporativas utilizadas por mais de 10 instituições financeiras.\n- Implementei e mantive funcionalidades de negócio utilizando Java, Spring Boot e SQL Server, dando suporte a fluxos bancários e transacionais.\n- Trabalhei com consultas SQL complexas, stored procedures e operações de banco de dados, incluindo investigações do comportamento das aplicações e do processamento de transações.\n- Contribuí para rotinas de processamento de pagamentos CNAB, integrações entre sistemas e atividades de desenvolvimento colaborativo com práticas ágeis.",

  es: "- Trabajé en Dunnas Tecnologia e Consultoria, asignado al equipo de Evertec Brasil, contribuyendo a soluciones bancarias empresariales utilizadas por más de 10 instituciones financieras.\n- Implementé y mantuve funcionalidades de negocio utilizando Java, Spring Boot y SQL Server, dando soporte a flujos bancarios y transaccionales.\n- Trabajé con consultas SQL complejas, procedimientos almacenados y operaciones de bases de datos, incluyendo investigaciones sobre el comportamiento de las aplicaciones y el procesamiento de transacciones.\n- Contribuí a rutinas de procesamiento de pagos CNAB, integraciones entre sistemas y actividades de desarrollo colaborativo con prácticas ágiles."
},

// Prefeitura de Mossoró
prefeituraPeriod: {
  en: "Nov 2024 – Jul 2025",
  pt: "Nov. 2024 – Jul. 2025",
  es: "Nov. 2024 – Jul. 2025"
},

prefeituraDesc: {
  en: "- Contributed to the development and maintenance of municipal web applications using Ruby on Rails, React, and Python.\n- Built an ETL solution as part of a data migration initiative, supporting the processing and migration of more than 100,000 human resources records for the municipal transparency portal.\n- Worked on data extraction, transformation, validation, and integration between different data sources and systems.\n- Supported backend functionality, APIs, and frontend improvements for public-sector applications.",

  pt: "- Contribuí para o desenvolvimento e a manutenção de aplicações web municipais utilizando Ruby on Rails, React e Python.\n- Desenvolvi uma solução ETL como parte de uma iniciativa de migração de dados, apoiando o processamento e a migração de mais de 100 mil registros de recursos humanos para o Portal da Transparência municipal.\n- Trabalhei com extração, transformação, validação e integração de dados entre diferentes fontes e sistemas.\n- Apoiei o desenvolvimento de funcionalidades backend, APIs e melhorias frontend em aplicações do setor público.",

  es: "- Contribuí al desarrollo y mantenimiento de aplicaciones web municipales utilizando Ruby on Rails, React y Python.\n- Desarrollé una solución ETL como parte de una iniciativa de migración de datos, apoyando el procesamiento y la migración de más de 100.000 registros de recursos humanos para el Portal de Transparencia municipal.\n- Trabajé con extracción, transformación, validación e integración de datos entre diferentes fuentes y sistemas.\n- Apoyé el desarrollo de funcionalidades backend, APIs y mejoras frontend en aplicaciones del sector público."
},

// Higia Way
higiaWay: {
  en: "Higia Way",
  pt: "Higia Way",
  es: "Higia Way"
},

researchScholarship: {
  en: "Research Scholarship – Software Developer",
  pt: "Bolsista de Pesquisa – Desenvolvedor de Software",
  es: "Becario de Investigación – Desarrollador de Software"
},

higiaWayPeriod: {
  en: "Sep 2024 – Aug 2025",
  pt: "Set. 2024 – Ago. 2025",
  es: "Sep. 2024 – Ago. 2025"
},

higiaWayDesc: {
  en: "- Contributed to an AI-powered chatbot designed to support pregnant women with accessible answers to common questions.\n- Worked on feature development, application maintenance, and bug fixes to improve system reliability.\n- Supported the evolution of conversational features and AI integrations.",

  pt: "- Contribuí para um chatbot com IA desenvolvido para auxiliar gestantes por meio de respostas acessíveis a dúvidas frequentes.\n- Atuei no desenvolvimento de funcionalidades, manutenção da aplicação e correção de problemas para melhorar a confiabilidade do sistema.\n- Apoiei a evolução dos recursos conversacionais e das integrações com inteligência artificial.",

  es: "- Contribuí a un chatbot con IA desarrollado para ayudar a mujeres embarazadas mediante respuestas accesibles a preguntas frecuentes.\n- Trabajé en el desarrollo de funcionalidades, mantenimiento de la aplicación y corrección de errores para mejorar la confiabilidad del sistema.\n- Apoyé la evolución de las funcionalidades conversacionales y las integraciones de inteligencia artificial."
},

// Compass UOL
cloudDevelopmentIntern: {
  en: "Cloud Development Intern",
  pt: "Estagiário de Desenvolvimento em Nuvem",
  es: "Practicante de Desarrollo Cloud"
},

compassPeriod: {
  en: "Jan 2024 – Jun 2024",
  pt: "Jan. 2024 – Jun. 2024",
  es: "Ene. 2024 – Jun. 2024"
},

compassUolDesc: {
  en: "- Participated in a cloud development training program focused on AWS services and serverless architectures.\n- Built hands-on projects using AWS Lambda, Amazon S3, and AWS Step Functions.\n- Worked on API development, cloud service integrations, and practical serverless workflows.\n- Earned the AWS Certified Cloud Practitioner certification.",

  pt: "- Participei de um programa de formação em desenvolvimento cloud com foco em serviços AWS e arquiteturas serverless.\n- Desenvolvi projetos práticos utilizando AWS Lambda, Amazon S3 e AWS Step Functions.\n- Trabalhei com desenvolvimento de APIs, integração de serviços em nuvem e fluxos serverless.\n- Conquistei a certificação AWS Certified Cloud Practitioner.",

  es: "- Participé en un programa de formación en desarrollo cloud enfocado en servicios AWS y arquitecturas serverless.\n- Desarrollé proyectos prácticos utilizando AWS Lambda, Amazon S3 y AWS Step Functions.\n- Trabajé con desarrollo de APIs, integración de servicios en la nube y flujos serverless.\n- Obtuve la certificación AWS Certified Cloud Practitioner."
},

// Volunteer Instructor
volunteerPeriod: {
  en: "Aug 2023 – Nov 2023",
  pt: "Ago. 2023 – Nov. 2023",
  es: "Ago. 2023 – Nov. 2023"
},

volunteerInstructorDesc: {
  en: "- Taught programming logic, algorithms, and Python fundamentals to approximately 20–30 beginner students.\n- Prepared structured learning materials and practical exercises to support students' understanding of core programming concepts.\n- Maintained a GitHub repository with course materials and exercises.",

  pt: "- Ministrei aulas de lógica de programação, algoritmos e fundamentos de Python para aproximadamente 20–30 alunos iniciantes.\n- Preparei materiais didáticos estruturados e exercícios práticos para apoiar a compreensão dos conceitos fundamentais de programação.\n- Mantive um repositório no GitHub com materiais e exercícios do curso.",

  es: "- Enseñé lógica de programación, algoritmos y fundamentos de Python a aproximadamente 20–30 estudiantes principiantes.\n- Preparé materiales didácticos estructurados y ejercicios prácticos para apoyar la comprensión de los conceptos fundamentales de programación.\n- Mantuve un repositorio en GitHub con materiales y ejercicios del curso."
},

};

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  // Translation function
  const t = (key: string): string => {
    if (!translations[key]) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    return translations[key][language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
