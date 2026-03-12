# Skynet Ops Audit Service

## Level 1 Overview
This project deploys the Skynet Ops Audit Service on AWS using **Terraform**, **ECS Fargate**, **ALB**, and **CloudWatch**. It is fully containerized and includes observability and auto-scaling.

## Features
- Containerized backend service with Fargate
- Secure networking with VPC and Security Groups
- Automatic scaling based on CPU utilization
- Observability with CloudWatch logs, dashboards, and alarms
- Cost monitoring using AWS Budgets
- Notification via SNS for errors and cost thresholds

## Architecture
![Architecture Diagram](diagram.png) 

## Deployment
1. Update `terraform/variables.tf` with your AWS account, VPC, and subnet IDs.
2. Run:
```bash
terraform init
terraform plan
terraform apply
```

## Level 2 – CI/CD for Safe Cloud Deployment

This project includes a CI/CD pipeline implemented using GitHub Actions to automate the container build and deployment workflow.

### Pipeline Overview

The CI/CD pipeline performs the following steps automatically whenever code is pushed to the repository:

1. Checkout the source code from the repository.
2. Build the Docker image for the service.
3. Authenticate with DockerHub using secure repository secrets.
4. Push the built Docker image to the DockerHub container registry.
5. Validate Terraform infrastructure configuration.

### Workflow Location

The CI/CD workflow configuration is located at:

```
.github/workflows/deploy.yml
```

### Docker Image

The pipeline builds and pushes the following image:

```
vaishnavi0009/skynet-ops-service:latest
```

### Security

Sensitive credentials such as DockerHub username and password are stored securely using GitHub repository secrets.

Secrets used:

* `DOCKER_USERNAME`
* `DOCKER_PASSWORD`

### Benefits of This CI/CD Setup

* Automated container builds
* Consistent deployment artifacts
* Reduced manual errors
* Secure secret handling
* Infrastructure validation before deployment

This pipeline ensures that every code change can be safely built and prepared for deployment in a reproducible manner.
