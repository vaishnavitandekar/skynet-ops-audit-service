# Cost Report – Skynet Ops Audit Service

This report summarizes expected monthly costs for running the ECS service.

## Monthly Budget
- Budget: $50 USD
- AWS Services Monitored: ECS, ALB, CloudWatch, SNS


## Expected Cost Breakdown
| Service           | Estimated Cost (USD) |
|-------------------|----------------------|
| ECS Fargate       | 25                   |
| ALB               | 5                    |
| EFS               | 10                   |
| CloudWatch Logs   | 5                    |
| SNS Notifications | 5                    |

> Total estimated: $50/month

## Alerts
- Email notifications configured for high CPU, high error rate, and budget threshold > 80%.