import profilePhoto from '../assets/profile.jpg';

export const getCVData = async () => {
  // Simulando llamada a API
  return {
    profile: {
      name: "Esteban Hernández Castro",
      title: "Software Developer | .NET • React • Flutter • AWS",
      bio: "Full-stack software developer focused on building scalable web and mobile applications, combining robust backend systems, modern frontend technologies, and cloud deployment. Hands-on experience developing and deploying a complete management system using ASP.NET Core, PostgreSQL, React, Flutter, and AWS.",
      email: "esfer170@gmail.com",
      location: "Mérida, Yucatán, Mexico",
      photo: profilePhoto,
      social: {
        linkedin: "linkedin.com/in/esteban-fernando-hernández-castro",
        github: "github.com/EstebanHdezC"
      }
    },
    experience: [
      {
        id: 1,
        company: "Plenumsoft - Células Plenum",
        role: "Professional Residency / Dual Education Project (IT)",
        period: "2025",
        description: "Designed, developed, and documented a cloud-based web and mobile system as part of a professional residency, focused on solving real operational requirements and improving automation."
      }
    ],
    projects: [
      {
        id: 1,
        title: "Farm Management System (Web + Mobile + Cloud)",
        role: "Full-Stack Developer",
        period: "2024 - Present",
        description: "Designed and developed a full-stack management system covering inventory, lots, sales with traceability, purchases, expenses, reports, and dashboards. Implemented REST APIs using ASP.NET Core and Entity Framework. Developed a responsive React web frontend and a Flutter mobile application. Deployed on AWS using PostgreSQL and Lambda."
      }
    ],
    education: [
      {
        id: 1,
        institution: "Instituto Tecnológico de Mérida",
        degree: "B.S. in Computer Systems Engineering",
        period: "2021 - 2025"
      }
    ],
    skills: {
      "Backend": ".NET, C#, ASP.NET Core, Entity Framework, REST APIs",
      "Frontend": "React, Angular, JavaScript, HTML, CSS",
      "Databases": "PostgreSQL, SQL Server",
      "Cloud & Tools": "AWS (RDS, Elastic Beanstalk, Lambda), Git/GitHub, Postman",
      "Mobile": "Flutter (Dart)",
      "Other": "Java, Python",
      "Languages": "Spanish (Native) | English (Intermediate)"
    }
  };
};
