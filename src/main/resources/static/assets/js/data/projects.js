(function (root, projects) {
  if (typeof module === 'object' && module.exports) {
    module.exports = projects;
  }

  if (root) {
    root.portfolioProjects = projects;
  }
})(typeof window === 'undefined' ? null : window, [
  {
    category: 'Java · JDBC · MySQL',
    collaboration: 'Hospital Management',
    title: 'Hospital Management System',
    description: 'A Java-based application for managing patient records, doctors, and appointments.',
    highlights: ['Implemented CRUD operations with JDBC and MySQL', 'Connected application flows to SQL data operations', 'Built a responsive interface with HTML, CSS, and JavaScript']
  },
  {
    category: 'Node.js · Express · Gemini API',
    collaboration: 'AI Healthcare',
    title: 'AI Healthcare Chatbot',
    description: 'A responsive chatbot experience that provides basic health guidance through the Gemini API.',
    highlights: ['Built the chat interface with HTML, CSS, and JavaScript', 'Implemented backend functionality with Node.js and Express', 'Maintained chat history for user interactions']
  },
  {
    category: 'Spring Boot · Spring AI · REST',
    collaboration: 'AI Research',
    title: 'AI Research Assistant',
    description: 'A Spring Boot application that creates structured research summaries from a user-provided topic.',
    highlights: ['Created REST endpoints to build prompts and return JSON responses', 'Integrated Gemini through Spring AI with API keys in application configuration', 'Handled failed or empty AI responses and tested endpoints with Postman']
  }
]);
