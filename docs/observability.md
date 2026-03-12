# Observability – Skynet Ops Audit Service

## Metrics
- ECS Service CPU & Memory utilization
- Service error count
- ALB request counts

## Logging
- Container logs are streamed to **CloudWatch Log Group** `/ecs/skynet-ops-service`
- Logs can be filtered by container name and service

## Dashboards
- CloudWatch dashboard visualizes CPU & Memory for the ECS service
- Alarms configured:
  - High CPU: triggers at 75%
  - High error rate: triggers at 5 errors/min
- Notifications sent via SNS

## Auto-scaling
- ECS service automatically scales between 1-3 tasks based on CPU usage