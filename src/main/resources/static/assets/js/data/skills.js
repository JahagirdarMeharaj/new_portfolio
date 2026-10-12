(function (root, skills) {
  if (typeof module === 'object' && module.exports) {
    module.exports = skills;
  }

  if (root) {
    root.portfolioSkills = skills;
  }
})(typeof window === 'undefined' ? null : window, [
  {
    title: 'Programming',
    description: 'Java and SQL, with a foundation in object-oriented programming.'
  },
  {
    title: 'Core Java',
    description: 'OOP, collections, exception handling, basic multithreading, JDBC, and file handling.'
  },
  {
    title: 'Frameworks',
    description: 'Spring Framework, Spring Core, Spring Boot, and Spring AI.'
  },
  {
    title: 'Databases',
    description: 'MySQL and Oracle SQL, including relational data and SQL queries.'
  },
  {
    title: 'Web',
    description: 'HTML, CSS, and JavaScript for responsive frontend experiences.'
  },
  {
    title: 'Developer Tools',
    description: 'Git, GitHub, Eclipse IDE, VS Code, Maven, and Postman.'
  }
]);
