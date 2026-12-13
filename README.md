[200~# AI-Powered DevOps Automation Platform

![Java](https://img.shields.io/badge/Java-21-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.2.0-brightgreen?logo=springboot)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Enabled-blue?logo=docker)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-black?logo=githubactions)
![License](https://img.shields.io/badge/License-MIT-green)

## Overview

The **AI-Powered DevOps Automation Platform** is a hands-on DevOps project designed to automate application development, containerization, CI/CD, cloud deployment, infrastructure provisioning, monitoring, and AI-assisted operational analysis.

The project currently contains a Task Management REST API developed using Java 21, Spring Boot, and PostgreSQL.

The application is containerized using Docker and Docker Compose. GitHub Actions is used to automate the build, test, and Docker image publishing process.

The long-term objective is to build an end-to-end DevOps platform with Kubernetes, Terraform, Ansible, Prometheus, Grafana, Loki, and Python-based AI log analysis.

## Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Maven Build and Tests]
    D --> E[Docker Image Build]
    E --> F[Docker Hub]
    F --> G[Docker Deployment]
    G --> H[Spring Boot REST API]
    H --> I[PostgreSQL Database]
```

### Planned future architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub]
    B --> C[GitHub Actions]
    C --> D[Docker Hub]
    D --> E[Kubernetes / K3s]
    F[Terraform] --> G[AWS Infrastructure]
    G --> E
    H[Ansible] --> G
    E --> I[Spring Boot Application]
    I --> J[PostgreSQL]
    E --> K[Prometheus]
    K --> L[Grafana]
    E --> M[Loki]
    M --> L
    L --> N[AI Log Analysis - Python]
```

## Application Screenshots

Add your actual project screenshots to `docs/images/` and use these paths:

### Task Management API

![API Response](docs/images/api-response.png)

### Docker Containers

![Docker Containers](docs/images/docker-containers.png)

### PostgreSQL Database

![PostgreSQL Database](docs/images/postgres-database.png)

### GitHub Actions CI/CD

![GitHub Actions Pipeline](docs/images/github-actions.png)

### Docker Hub Repository

![Docker Hub Images](docs/images/dockerhub-images.png)

> Note: These images are screenshot placeholders. Replace them with screenshots from your running application and tools.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Java 21 |
| Backend Framework | Spring Boot |
| Database | PostgreSQL 16 |
| ORM | Spring Data JPA / Hibernate |
| Build Tool | Maven |
| Version Control | Git and GitHub |
| Containerization | Docker |
| Container Orchestration | Docker Compose |
| CI/CD | GitHub Actions |
| Container Registry | Docker Hub |
| Cloud Platform | AWS EC2 |
| Future Orchestration | Kubernetes / K3s |
| Infrastructure as Code | Terraform |
| Configuration Management | Ansible |
| Monitoring | Prometheus and Grafana |
| Logging | Loki |
| AI Automation | Python |

## Current Application Features

- Create new tasks.
- Retrieve all tasks.
- Retrieve tasks by ID.
- Update existing tasks.
- Delete tasks.
- Store task information in PostgreSQL.
- Run the application and database in separate Docker containers.
- Persist database data using a Docker named volume.
- Automate builds and Docker image publishing through GitHub Actions.

## Project Structure

```text
ai-devops-platform/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── docs/
│   └── images/
│       ├── api-response.png
│       ├── docker-containers.png
│       ├── postgres-database.png
│       ├── github-actions.png
│       └── dockerhub-images.png
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/devops/task_manager/
│   │   │       ├── controller/
│   │   │       ├── entity/
│   │   │       ├── repository/
│   │   │       ├── service/
│   │   │       └── TaskManagerApplication.java
│   │   │
│   │   └── resources/
│   │
│   └── test/
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yaml
├── pom.xml
└── README.md
```

## Prerequisites

Install the following tools:

- Java 21
- Maven
- Git
- Docker Engine
- Docker Compose plugin
- GitHub account
- Docker Hub account

Verify the installations:

```bash
java -version
mvn -version
git --version
docker --version
docker compose version
```

## Installation and Execution

### 1. Clone the repository

```bash
git clone https://github.com/Tejesh00318/ai.git

cd ai
```

### 2. Run the application using Maven

```bash
mvn clean package
```

Start the application:

```bash
mvn spring-boot:run
```

The application will run on:

```text
http://localhost:8080
```

Make sure PostgreSQL is configured and running before starting the application directly with Maven.

### 3. Build Docker image

```bash
docker build -t task-manager-app:latest .
```

Verify the image:

```bash
docker images
```

### 4. Start the application using Docker Compose

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker ps
```

Check all containers:

```bash
docker ps -a
```

Check container logs:

```bash
docker compose logs
```

Follow application logs:

```bash
docker logs -f task-management-app
```

Follow PostgreSQL logs:

```bash
docker logs -f task-postgres
```

### 5. Stop and restart containers

Stop the containers:

```bash
docker compose stop
```

Start them again:

```bash
docker compose start
```

Restart containers:

```bash
docker compose restart
```

Stop and remove containers and the Compose network:

```bash
docker compose down
```

> The named PostgreSQL volume is preserved by this command. Do not use `docker compose down -v` unless you intentionally want to delete the database volume and its stored data.

## PostgreSQL Database Access

Connect to the PostgreSQL container:

```bash
docker exec -it task-postgres \
psql -U taskuser -d taskdb
```

Useful PostgreSQL commands:

```sql
-- List databases
\l

-- List tables
\dt

-- View all tasks
SELECT * FROM tasks;

-- Exit PostgreSQL
\q
```

Database configuration used in the Docker Compose setup:

| Parameter | Value |
|---|---|
| Database | taskdb |
| Username | taskuser |
| PostgreSQL image | postgres:16 |
| Container | task-postgres |
| Internal port | 5432 |

Use environment variables or secrets for passwords in production rather than committing credentials to Git.

## REST API Endpoints

Base URL:

```text
http://localhost:8080/api/tasks
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/{id}` | Retrieve task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |

### Create a Task

```bash
curl -X POST http://localhost:8080/api/tasks \
-H "Content-Type: application/json" \
-d '{
  "title": "Learn Docker",
  "description": "Complete Docker Compose practice",
  "completed": false
}'
```

### Retrieve All Tasks

```bash
curl http://localhost:8080/api/tasks
```

### Retrieve a Task by ID

```bash
curl http://localhost:8080/api/tasks/1
```

### Update a Task

```bash
curl -X PUT http://localhost:8080/api/tasks/1 \
-H "Content-Type: application/json" \
-d '{
  "title": "Learn Docker and Compose",
  "description": "Docker Compose completed",
  "completed": true
}'
```

### Delete a Task

```bash
curl -X DELETE http://localhost:8080/api/tasks/1
```

## GitHub Actions CI/CD

The project uses GitHub Actions to automate the application build and Docker image publishing workflow.

### Pipeline Workflow

1. Developer pushes code to the main branch.
2. GitHub Actions checks out the repository.
3. Java 21 environment is configured.
4. Maven builds and tests the application.
5. Docker Buildx builds the image.
6. GitHub Actions authenticates with Docker Hub.
7. Docker images are published with commit-based tags.

### GitHub Secrets Configuration

Configure these secrets under:

GitHub Repository → Settings → Secrets and variables → Actions.

| Secret | Description |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub access token |

Never store Docker Hub credentials directly in the workflow file.

### Workflow Location

```text
.github/workflows/main.yml
```

### Push Code to Trigger CI/CD

```bash
git add .
git commit -m "Update application"
git push origin main
```

Monitor the workflow from:

https://github.com/Tejesh00318/ai/actions

## AWS EC2 Deployment

The Dockerized application can run on an AWS EC2 instance.

Connect to your instance:

```bash
ssh -i your-key.pem ec2-user@YOUR_EC2_PUBLIC_IP
```

Check Docker:

```bash
docker --version
docker compose version
```

Check the application:

```bash
docker ps
```

Access the API:

```text
http://YOUR_EC2_PUBLIC_IP:8080/api/tasks
```

Configure the EC2 security group to allow TCP port 8080 from your trusted IP for testing. Do not expose PostgreSQL port 5432 publicly.

## Troubleshooting

### Docker container name conflict

```bash
docker ps -a
docker rm -f task-postgres
docker compose up -d
```

Only remove the old container after confirming it belongs to this project. Removing the container does not require deleting the PostgreSQL volume.

### View application logs

```bash
docker logs task-management-app
```

### View database logs

```bash
docker logs task-postgres
```

### Check Docker Compose status

```bash
docker compose ps
```

### Rebuild application

```bash
docker compose up -d --build
```

### Check API response

```bash
curl -i http://localhost:8080/api/tasks
```

## Project Roadmap

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Spring Boot REST API and PostgreSQL | Completed |
| Phase 2 | Git and GitHub | Completed |
| Phase 3 | Docker and Docker Compose | Core setup completed |
| Phase 4 | GitHub Actions CI/CD | In progress |
| Phase 5 | Kubernetes / K3s deployment | Planned |
| Phase 6 | Terraform infrastructure provisioning | Planned |
| Phase 7 | Ansible automation | Planned |
| Phase 8 | Prometheus and Grafana monitoring | Planned |
| Phase 9 | Loki and Alertmanager | Planned |
| Phase 10 | Python-based AI log analysis and automation | Planned |

## Learning Outcomes

Through this project, I am gaining hands-on experience in:

- Developing and containerizing Java applications.
- Managing PostgreSQL databases.
- Building Docker images and running containers.
- Automating CI/CD pipelines.
- Publishing container images to Docker Hub.
- Deploying applications on AWS EC2.
- Learning infrastructure automation and Kubernetes.
- Implementing monitoring and AI-assisted DevOps operations.

## Author

**Tejesh**

GitHub: https://github.com/Tejesh00318

Project Repository: https://github.com/Tejesh00318/ai

---

*This project is being developed incrementally as a practical learning initiative in Cloud Computing, DevOps, automation, and AI-powered operations.*


