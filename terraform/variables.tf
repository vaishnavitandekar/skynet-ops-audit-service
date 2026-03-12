variable "region" {
  description = "AWS region to deploy resources"
  default     = "ap-south-1"
}
variable "vpc_id" {
  description = "VPC ID where ECS will be deployed"
  default     = "vpc-0aecf5a956280f981"
}

variable "subnet_ids" {
  description = "List of subnet IDs for ECS tasks"
  default = [
    "subnet-0524c1f81c0b9934f",
    "subnet-004f08a9f24f5bd04"
  ]
}

variable "ecs_cluster_name" {
  description = "Name of the ECS Cluster"
  default     = "skynet-ops-cluster"
}

variable "service_name" {
  description = "ECS Service name"
  default     = "skynet-ops-audit-service"
}

variable "docker_image" {
  description = "Docker image URI"
  default     = "vaishnavi0009/skynet-ops-service:latest"
}

variable "container_port" {
  description = "Port your container listens on"
  default     = 3000
}

variable "env_vars" {
  description = "Environment variables to inject into container"
  default = {
    PORT                 = "3000"
    NODE_ENV             = "dev"
    LOG_LEVEL            = "info"
    STORE_BACKEND        = "sqlite"
    SERVICE_NAME         = "skynet-ops-audit"
    METRICS_DEMO_ENABLED = "true"
    MAX_EVENTS_LIMIT     = "100"
    DB_URL               = "/app/data/events.db"
  }
}