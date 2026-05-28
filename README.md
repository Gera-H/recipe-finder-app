# 🍽️ Recipe Finder App

## Overview
Recipe Finder is a web application that allows users to search and discover recipes
based on their preferences. Built with a modern frontend stack and deployed using 
Docker and Nginx on Google Cloud Run for reliable, scalable hosting.

## 🗂️ Project Structure
```
recipe-finder-app/
│
├── css/                  # Stylesheets
├── js/                   # JavaScript files
├── index.html            # Main entry point
├── Dockerfile            # Container configuration
├── nginx.conf            # Web server configuration
└── README.md             # Project documentation
```
## 🌐 Live Demo
[Click here to view the live site](https://recipe-finder-939280509143.us-central1.run.app)

## 🛠️ Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Web Server:** Nginx
- **Containerization:** Docker
- **Cloud Hosting:** Google Cloud Run

## 🚀 Running Locally
```bash
# Build the Docker image
docker build -t recipe-finder-app .

# Run the container
docker run -p 8080:80 recipe-finder-app
```
Then open `http://localhost:8080` in your browser.
