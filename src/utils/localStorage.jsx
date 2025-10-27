// localStorage.clear()

const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "e@e.com",
    password: "123",
    tasks: [
      {
        title: "Design homepage",
        description: "Create a modern homepage layout",
        date: "2025-10-05",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix login bug",
        description: "Resolve issue with login form",
        date: "2025-10-06",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Write API documentation",
        description: "Document all endpoints for API",
        date: "2025-10-07",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 2,
    firstName: "Isha",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Update database schema",
        description: "Add new fields to user table",
        date: "2025-10-04",
        category: "Database",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Test payment gateway",
        description: "Ensure all transactions succeed",
        date: "2025-10-05",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Team meeting",
        description: "Discuss sprint tasks and goals",
        date: "2025-10-06",
        category: "Meeting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Create logo",
        description: "Design a new logo for the project",
        date: "2025-10-03",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Setup CI/CD",
        description: "Integrate automated deployment pipeline",
        date: "2025-10-04",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Prepare report",
        description: "Monthly performance report",
        date: "2025-10-05",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code review",
        description: "Review pull requests from team",
        date: "2025-10-06",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    }
  },
  {
    id: 4,
    firstName: "Priya",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Update landing page",
        description: "Improve UI and UX",
        date: "2025-10-01",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Server maintenance",
        description: "Check logs and optimize performance",
        date: "2025-10-03",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Client follow-up",
        description: "Email clients about new updates",
        date: "2025-10-04",
        category: "Communication",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 5,
    firstName: "Kabir",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Bug fixing",
        description: "Resolve all critical bugs",
        date: "2025-10-02",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team training",
        description: "Conduct training session for new tools",
        date: "2025-10-03",
        category: "Training",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Prepare presentation",
        description: "Project status presentation",
        date: "2025-10-05",
        category: "Reporting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Client meeting",
        description: "Discuss new project requirements",
        date: "2025-10-06",
        category: "Communication",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Database backup",
        description: "Backup all important data",
        date: "2025-10-07",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCount: {
      active: 3,
      newTask: 1,
      completed: 2,
      failed: 0
    }
  }
];

  const admin = [{
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }]



  export const setLocalStorage = () =>{
    localStorage.setItem("employees",JSON.stringify(employees))
    localStorage.setItem("admin",JSON.stringify(admin))
  }
  export const getLocalStorage = () =>{
    const employees = JSON.parse(localStorage.getItem("employees"))
    const admin = JSON.parse(localStorage.getItem("admin"))
    return {employees, admin}
  }


  // 1:29:30


//    Riti Kumari 
// ✨ Love Babbar 
// ✨ Hareesh Rajendran 
// ✨ CodeWithHarry
// ✨ Nikhil Lohia
// ✨ Shradha Khapra
// ✨ Kunal Kushwaha 
// ✨ Jenny 
// ✨ Madhavan A 
// ✨ Raj Vikramaditya 
// ✨ Ajay Suneja 🇮🇳 ( Technical Suneja ) 