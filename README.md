# Meharaj Jahagirdar Portfolio

A Spring Boot application that packages and serves the portfolio's existing vanilla HTML, CSS, and JavaScript frontend. The visual design and page URLs are preserved; no frontend framework or database is required.

The architecture intentionally keeps Spring Boot as the static web host. The browser owns navigation, project rendering, and contact-form validation; Java has no business or persistence layer because the current portfolio has no server-side use cases.

## Requirements

- Java 17 or newer
- Apache Maven 3.6.3 or newer

## Run locally

From the project root:

```sh
mvn spring-boot:run
```

Open `http://localhost:8080`. The home page is served at `/`, and the other pages are available directly at `/pages/about.html`, `/pages/projects.html`, and `/pages/contact.html`. The server listens on port `8080` by default and uses the `PORT` environment variable when set.

## Build and test

```sh
mvn test
mvn clean package
java -jar target/portfolio-1.0.0.jar
```

The Spring Boot integration tests verify direct page routes and static CSS, JavaScript, and image resources. Optional frontend unit tests use Node.js 18.12 or newer:

```sh
npm test
```

## Deploy

Build the executable JAR with `mvn clean package`, then deploy `target/portfolio-1.0.0.jar` to a Java 17+ hosting service. Configure the platform to run `java -jar target/portfolio-1.0.0.jar` and expose its assigned HTTP port.

## Project structure

```text
.
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/com/meharaj/portfolio/
│   │   │   └── PortfolioApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── pages/
│   │           └── assets/
│   │               ├── css/
│   │               ├── images/
│   │               └── js/
│   │                   ├── main.js
│   │                   ├── navigation.js
│   │                   ├── components/
│   │                   ├── data/
│   │                   ├── services/
│   │                   └── utils/
│   └── test/java/com/meharaj/portfolio/
│       └── PortfolioApplicationTests.java
├── tests/                 # Optional Node.js frontend unit tests
├── package.json
└── README.md
```

Contact messages continue to use the visitor's email application through a `mailto:` link; this project does not introduce a backend email service or store submitted messages.

Keep backend additions focused on real server responsibilities. Add controllers, persistence, or server-side contact delivery only when the portfolio gains a corresponding backend feature.
