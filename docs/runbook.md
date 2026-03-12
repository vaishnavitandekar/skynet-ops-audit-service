# Runbook – Skynet Ops Audit Service

## Access
- ECS tasks run in private subnets (assign_public_ip: true for testing)
- Logs available in CloudWatch

## Common Tasks
### Restart ECS Service
```bash
aws ecs update-service --cluster <cluster_name> --service <service_name> --force-new-deployment