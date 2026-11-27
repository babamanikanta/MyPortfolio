const projectsData = [
  {
    title: "AI Travel Planner",
    category: "Generative AI",
    date: "September 2026",
    tools: ["Python", "LangChain", "Gemini API", "Pydantic", "Generative AI"],
    points: [
      "Developed a Generative AI travel planner using LangChain and Gemini to generate personalized itineraries based on destination, budget, trip duration, and user interests.",
      "Designed structured prompt templates and connected the Gemini chat model through a LangChain chain to generate destination overviews, day-wise itineraries, activities, food suggestions, and travel tips.",
      "Used Pydantic-based output parsing to structure AI responses and added budget-based itinerary regeneration for different travel preferences.",
    ],
  },
  {
    title: "Employee Attrition Prediction using Decision Tree",
    category: "Machine Learning",
    date: "November 2025",
    tools: ["Python", "PySpark", "Spark MLlib", "Decision Tree"],
    points: [
      "Developed an employee attrition prediction model using PySpark and Decision Tree classification to predict whether employees are likely to leave or stay based on demographic, job, compensation, and workplace features.",
      "Preprocessed data by removing irrelevant identifiers, handling missing values, encoding categorical variables using StringIndexer, and combining features using VectorAssembler.",
      "Built a Spark ML pipeline, trained the model using a 70:30 train-test split, evaluated prediction accuracy, and extracted decision rules and prediction results for analysis.",
    ],
  },
  {
    title: "Retail Banking Database Management System",
    category: "Data & Databases",
    date: "September 2026",
    tools: ["MySQL", "SQL", "Relational Database Design"],
    points: [
      "Designed and implemented a relational banking database in MySQL to manage customers, accounts, transactions, branches, and loans using primary and foreign key relationships.",
      "Developed SQL queries using JOINs, GROUP BY, aggregate functions, subqueries, and filtering to analyze account balances, customer relationships, transaction activity, and loan information.",
      "Generated insights on account distribution and balances, customers without active accounts, transaction channels, branch-wise loans, and customers holding multiple accounts.",
    ],
  },
  {
    title: "Attendance Management System",
    category: "Python Development",
    date: "September 2026",
    tools: ["Python", "JSON", "File Handling", "Dictionaries"],
    points: [
      "Developed a Python-based attendance management system to add students, mark daily attendance, and maintain records using dictionaries and JSON file handling.",
      "Implemented date-wise attendance tracking where each student is recorded as present or absent, with a new date added whenever attendance is marked.",
      "Implemented file read/write operations to persist attendance data across program executions and display records in a clear, structured format.",
    ],
  },
];

export default projectsData;
