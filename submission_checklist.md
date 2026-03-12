## 1) Candidate & Submission Info

- **Name:** Vaishnavi Tandekar

- **Email:** vaishnavitandekar1@gmail.com

- **Chosen Cloud Platform:** AWS

- **Level Submitted:** Level 1 and level 2

- **Level 2 Option Chosen (if any):** CI/CD for Safe Cloud Deployments

- **GitHub Repo Link:** https://github.com/vaishnavitandekar/skynet-ops-audit-service

- **Submission Date (UTC):** 2026-03-11

## 2) What I Implemented (Summary)
### Level 1

- Node.js mini service (/health, /events)

- Dockerized service

- Cloud deployment via Terraform (ECS Fargate + ALB)

- Infrastructure as Code (Terraform)

- Cost optimization report (Budgets + alerts + log retention)

- Observability setup (CloudWatch logs, metrics, alarms, dashboards)
-  Security/secrets approach (.env for secrets, IAM least-privilege roles)

- Ops runbook (common failure scenarios documented)

- README with setup + teardown instructions

### Level 2 (Optional)
- Option B — CI/CD for Safe Cloud Deployments


## 3) Repository Structure
### Service Code

- Service path: service/

- Main entry file: service/app.js

- Local run command: node app.js

### Docker

- Dockerfile path: Dockerfile

- .dockerignore path: .dockerignore

### Infrastructure as Code

- IaC tool used: Terraform

- IaC root path: terraform/

- Environment config files: terraform/variables.tf

### Docs

- README path: README.md

- Cost report path: cost-report.md

- Runbook path: runbook.md

- Observability notes/dashboard path: observability.md

### Level 2

- Level 2 implementation path(s): .github/workflows/deploy.yml

- Level 2 documentation path: README.md


## 4) Local Run Instructions
Prerequisites

- Docker installed

- Node.js installed

- Terraform installed

- AWS CLI installed

# Local Setup
```bash
# Install Node.js dependencies
cd service
npm install

# Run the service locally
node app.js

# Test endpoints
curl http://localhost:3000/health
curl -X POST http://localhost:3000/events -H "Content-Type: application/json" -d '{"event":"test"}'
curl http://localhost:3000/events
```
## 5) API Endpoint Checklist

- GET /health works ✅

- POST /events stores an event ✅

- GET /events returns events ✅

- Invalid payloads return 400 ✅

## 6) Cloud Deployment Summary

- Deployment Type: Real cloud deployment using AWS Fargate + ECS with Terraform IaC.

- Cloud Services Used: AWS ECS (Fargate)

- Storage/DB: None in this pilot (optional: EFS if needed, currently not used)

- Networking/Ingress: ALB (Application Load Balancer), VPC, Subnets, Security Groups

- Logging/Monitoring: AWS CloudWatch Logs, Metrics, Dashboards

- Secrets: AWS SSM Parameter Store (for environment variables)

- Budgeting/Alerts: AWS Budgets + SNS for email alerts

- Container Registry: Docker Hub (vaishnavi0009/skynet-ops-service)

- IAM / Service Account: ECS Task Role and ECS Execution Role with least privilege policies

## 7) Cost Optimization Report

### Cost Estimate Summary:

- Monthly estimate: ~$15–20 for small-scale Fargate deployment

- Assumptions: 1 Fargate task, 256 CPU / 512MB RAM, 7-day log retention

### Component-wise Cost Breakdown:

| Service	        | Estimated Cost / Month |	Notes                     |
|-------------------|------------------------|----------------------------|       
| ECS Fargate       | $12                    |  CPU & Memory only charged |
| ALB	            | $3                     |	Small traffic             |
| CloudWatch Logs	| $1–2                   |	7-day retention           |
| SNS               | <$1                    | Email alerts only          |

### Cost Controls Implemented / Proposed:

- AWS Budgets alert at 80% threshold

- Tags for cost tracking (Service: skynet-ops-service)

- CloudWatch log retention set to 7 days

- Non-prod scale-to-zero approach with desired_count = 0 if idle

- Terraform destroy instructions included for teardown

### Common Cost Traps Accounted For:

- Idle Fargate tasks running continuously

- Unused load balancer listeners

- Log retention too long

- Over-provisioned CPU/memory

- No tagging for cost visibility

- Unmonitored CloudWatch alarms leading to unnoticed spikes

- No budget alerts

- Public exposure causing unexpected traffic

## 8) Observability & Monitoring

**Logging:**

- Structured logs implemented using awslogs driver

- Log level configurable via environment variables

- Sample logs included in observability.md

**Metrics:**

- Request latency metric

- Error count / error rate

- Traffic volume / request count

- Health signal monitoring via /health endpoint

**Alerts:**

- High CPU Alarm: >75% for 2 consecutive periods, triggers SNS alert

- High Error Rate: >5 errors per minute, triggers SNS alert

**Evidence:**

- Dashboard screenshots included in observability.md

- CloudWatch dashboard captures CPU, Memory, and custom metrics

### 9) Security / Secrets / IAM

**Secrets:**

- No secrets committed to repo

- .env.example included for local setup

- Environment variables managed via Terraform and optionally SSM Parameter Store

**IAM / Access Control:**

- ECS Execution Role: AmazonECSTaskExecutionRolePolicy

- ECS Task Role: AmazonSSMReadOnlyAccess

- Least-privilege applied: only required permissions granted

- Dangerous overbroad permissions avoided

**Security Basics:**

- Container hardened using Node.js best practices

- Public exposure controlled via security group rules

- Only required ports open (80, 3000)

### 10) Ops Runbook

**Runbook file path:** runbook.md

**Covered scenarios:**

- Service down / health checks failing ✅

- Latency spike ✅

- Sudden cost spike ✅

- DB/storage issue ✅ (if implemented)

- Bad deployment / rollback ✅

- Accidental public exposure / misconfiguration ✅

### 11) IaC Validation / Reproducibility

**Terraform:**

- terraform init works ✅

- terraform validate works ✅

- terraform plan works ✅

- Variables documented in terraform.tfvars

- Outputs documented in outputs.tf

**Teardown:**

- terraform destroy cleans up all resources

- Caveats: CloudWatch log groups persist unless manually deleted

### 12) Known Limitations / Trade-offs

- No persistent database implemented (currently stateless service)

- Only one environment (no dev/staging/production separation)

- EFS volume removed for simplicity (optional in future)

- Docker image hosted on Docker Hub instead of private ECR

- Auto-scaling only based on CPU (no memory or request-based scaling yet)

### 13) AI Tool Usage Disclosure

**AI tools used:**

- ChatGPT

**What I used AI for:**

- Terraform optimization suggestions

- Architecture diagram draft

- Readme & documentation writing support

**What I manually verified / tested:**

- Terraform plan & apply in AWS ✅

- ECS service deployment ✅

- Load balancer routing & health checks ✅

- Logs, CloudWatch metrics, and alarms ✅