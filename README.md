# Empire
#  WeatherX Nepal

### Your Weather, Your World.

WeatherX Nepal is a weather forecasting website that allows users to search for cities and view real-time weather conditions and a 7-day weather forecast.

Our goal is to make weather information simple, accessible, and easy to understand for everyone.

---

##  Project Overview

WeatherX Nepal is a web-based weather application developed using HTML, CSS, JavaScript, Node.js, and Express.js.

Users can enter a city name and get weather information through the Open-Meteo API.

##  Problems We Aim to Solve

- People need quick access to weather information for different cities.
- Checking weather information across multiple websites can be inconvenient.
- Users need current weather conditions before planning their daily activities.
- Weather information should be accessible through a simple, user-friendly website.

##  Features

-  Search weather by city name.
-  Display current temperature.
-  Show humidity levels.
-  Display wind speed.
-  Show feels-like temperature.
-  Display precipitation information.
- 7-day weather forecast.
-  Weather information for supported locations worldwide.
-  Responsive website design.

##  Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Website styling and design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend server |
| Axios | API requests |
| Open-Meteo API | Weather and forecast data |
| Git & GitHub | Version control and collaboration |

##  AI Tools Used

**ChatGPT (OpenAI)**

We used ChatGPT as an AI-assisted development tool for:

- Understanding the project requirements.
- Learning JavaScript and Node.js concepts.
- Getting help with frontend and backend development.
- Debugging errors during development.
- Understanding API integration.
- Improving the project structure and documentation.

AI was used as a development assistant. The project was assembled and tested by our team.

##  Challenges We Faced

During development, we faced several technical challenges:

1. **Node.js and npm setup:** We encountered PowerShell execution-policy issues while running npm commands.

2. **Project structure:** We had to understand how to organize frontend files and backend files correctly.

3. **JavaScript syntax errors:** An extra closing bracket caused problems in our fetch request.

4. **API integration:** Connecting the frontend to the Express backend and retrieving weather information required debugging.

5. **Backend errors:** We encountered errors while fetching weather data from Open-Meteo.

6. **Frontend debugging:** We had to troubleshoot JavaScript loading and API connection issues.

###  What We Learned

- How frontend and backend systems communicate.
- How to use JavaScript Fetch API.
- How to create an Express.js server.
- How to integrate third-party APIs.
- How to handle errors in JavaScript.
- How to organize a real-world web development project.
- How to use Git and GitHub for project collaboration.

##  Project Structure

```text
WeatherXnepal/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── node_modules/
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd WeatherXnepal
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

### 5. Open the website

Visit:

```text
http://localhost:3000
```

##  Weather API

WeatherX Nepal uses the free Open-Meteo API.

Website: https://open-meteo.com/

The API provides:
- Geocoding information.
- Current weather conditions.
- Daily temperature forecasts.
- Precipitation probability.

##  Future Improvements
- Weather icons and animations.
- Automatic location detection.
- Weather alerts and notifications.
- Interactive weather maps.
- Improved mobile experience.
- More detailed weather information.

##  Team

**Project Name:** WeatherX Nepal

**Project Type:** Weather Forecasting Web Application

**Developed for:** Hackathon Competition

##  Acknowledgements

- Open-Meteo for providing weather data.
- OpenAI ChatGPT for development assistance.
- Our team members for their effort, collaboration, and learning throughout the project.
- Team Member
  1) Prince Maharjan
  2) Dipson Maharjan
  3) Raunak Chaudhary
  4) Subham Ghimire

---

**WeatherX Nepal — Making weather information accessible to everyone.** 🌦️
