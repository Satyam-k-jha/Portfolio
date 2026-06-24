/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Satyam Kumar Jha",
  title: "Hi all, I'm Satyam",
  subTitle: emoji(
    "Software Engineer with 1.5+ years of experience building scalable backend systems using ASP.NET Core, PostgreSQL, Azure IoT Hub, REST APIs, and Angular. Passionate about backend engineering, distributed systems, system design, and competitive programming."
  ),
  resumeLink: "yes", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Satyam-k-jha",
  linkedin: "https://www.linkedin.com/in/satyam-kumar-jha-13052001/",
  gmail: "skumar65321@gmail.com",
  leetcode: "https://leetcode.com/u/Satyam_013/",
  codeforces: "https://codeforces.com/profile/Satyam_1305",
  codechef: "https://www.codechef.com/users/satyam13052001",
  codolio: "https://codolio.com/profile/Satyam013",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "BACKEND SOFTWARE ENGINEER FOCUSED ON SCALABILITY & SYSTEM DESIGN",
  skills: [
    emoji(
      "⚡ Develop scalable backend systems and robust REST APIs using ASP.NET Core and .NET"
    ),
    emoji(
      "⚡ Manage relational databases like PostgreSQL and SQL Server with Entity Framework Core"
    ),
    emoji(
      "⚡ Design and deploy cloud-connected applications utilizing Microsoft Azure and Azure IoT Hub"
    ),
    emoji(
      "⚡ Architect microservices, distributed systems, and event-driven architectures"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "C++",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "C#",
      fontAwesomeClassname: "fas fa-terminal"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "ASP.NET Core",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "Angular",
      fontAwesomeClassname: "fab fa-angular"
    },
    {
      skillName: "PostgreSQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Microsoft Azure",
      fontAwesomeClassname: "fab fa-microsoft"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "Postman",
      fontAwesomeClassname: "fas fa-paper-plane"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Noida Institute of Engineering and Technology",
      logo: require("./assets/images/niet_logo.png"),
      subHeader: "Bachelor of Technology in Information Technology",
      duration: "2020 - 2024",
      desc: "CGPA: 8.63",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Programming",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend Development",
      progressPercentage: "85%"
    },
    {
      Stack: "Databases & Systems",
      progressPercentage: "80%"
    },
    {
      Stack: "Cloud & Tools",
      progressPercentage: "75%"
    },
    {
      Stack: "Frontend (Angular)",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Software Engineer",
      company: "LTIMindtree",
      companylogo: require("./assets/images/ltimindtree.png"),
      date: "February 2025 – Present",
      desc: "Developed backend features for cloud-based IoT platforms using ASP.NET Core, PostgreSQL, Angular and Azure IoT Hub.",
      descBullets: [
        "Developed backend features for cloud-based IoT platforms using ASP.NET Core, PostgreSQL, Angular and Azure IoT Hub enabling monitoring of 100,000+ IoT sensors across 3,000+ Gram Panchayats.",
        "Designed scalable REST APIs for hierarchical telemetry aggregation.",
        "Optimized SQL queries and asynchronous backend processing improving API response time by approximately 40%.",
        "Implemented JWT authentication and Role Based Access Control.",
        "Built Incident Management, Work Order Management and Spare Inventory modules.",
        "Worked with Azure DevOps CI/CD, production deployments and bug fixes."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "PERSONAL AND SOFTWARE DEVELOPMENT PROJECTS",
  projects: [
    {
      image: require("./assets/images/flight_optimizer.png"),
      projectName: "Flight Route Optimization Engine",
      projectDesc:
        "Graph-based flight routing engine using Dijkstra's Algorithm and A* Search with Modern C++. (C++, STL, Graph Algorithms, C#, .NET)",
      footerLink: [
        {
          name: "Github",
          url: "https://github.com/Satyam-k-jha/flight-optimizer"
        }
      ]
    },
    {
      image: require("./assets/images/cooking_hub.png"),
      projectName: "Cooking Hub",
      projectDesc:
        "Full-stack SaaS platform featuring role-based authentication, RESTful APIs, and responsive design. (ASP.NET Core, Angular, SQL Server, Entity Framework)",
      footerLink: [
        {
          name: "Github",
          url: "https://github.com/Satyam-k-jha/NZWalks.API"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, and Competitive Programming milestones!",

  achievementsCards: [
    {
      title: "Competitive Programming",
      subtitle:
        "Solved 1200+ DSA problems. LeetCode Knight (Peak Rating: 2110), Codeforces Specialist (Peak Rating: 1562), CodeChef 4★ (Peak Rating: 1809).",
      image: require("./assets/images/dsa_badge.png"),
      imageAlt: "Competitive Programming Icon",
      footerLink: [
        {
          name: "LeetCode",
          url: "https://leetcode.com/u/Satyam_013/"
        },
        {
          name: "Codeforces",
          url: "https://codeforces.com/profile/Satyam_1305"
        },
        {
          name: "CodeChef",
          url: "https://www.codechef.com/users/satyam13052001"
        },
        {
          name: "Codolio",
          url: "https://codolio.com/profile/Satyam013"
        }
      ]
    },
    {
      title: "GATE Qualified",
      subtitle:
        "Qualified GATE 2023 and GATE 2024 (Graduate Aptitude Test in Engineering) in Computer Science & Information Technology.",
      image: require("./assets/images/gate_badge.png"),
      imageAlt: "Academic Badge",
      footerLink: []
    },
    {
      title: "Microsoft Certified: Azure Fundamentals",
      subtitle:
        "Demonstrated foundational knowledge of cloud services and how those services are provided with Microsoft Azure.",
      image: require("./assets/images/azure_fundamentals.png"),
      imageAlt: "Microsoft Azure Logo",
      footerLink: [
        {
          name: "Verification",
          url: "https://learn.microsoft.com/api/credentials/share/en-us/Satyamjha-5584/FF3E6F230B457C8?sharingId=7ED906C0C1805E8A"
        }
      ]
    },
    {
      title: "Google Cloud Skill Boost",
      subtitle:
        "Completed various Google Cloud hands-on labs and quests, demonstrating proficiency in cloud technologies.",
      image: require("./assets/images/gcp_badge.png"),
      imageAlt: "Google Cloud Logo",
      footerLink: [
        {
          name: "Verification",
          url: "https://www.skills.google/public_profiles/4e43a375-2ef4-4cf9-9433-6ca1ba645389"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "",
  talks: [],
  display: false
};

// Podcast Section

const podcastSection = {
  title: "",
  subtitle: "",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true
};

const contactInfo = {
  title: emoji("Reach Out to me! ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-6005297663",
  email_address: "skumar65321@gmail.com",
  bio: "Software Engineer with 1.5+ years of experience building scalable backend systems using ASP.NET Core, PostgreSQL, Azure IoT Hub, REST APIs, and Angular.",
  location: "Bengaluru, India"
};

// Twitter Section

const twitterDetails = {
  userName: "",
  display: false
};

const isHireable = true; // Open to opportunities: Yes

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
