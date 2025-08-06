#!/bin/bash

# Deployment script for enterprise application

# Build the application
./scripts/build.sh

# Push Docker image to AWS ECR or other container registry
echo "Building Docker image..."
docker build -t enterprise_app .

echo "Tagging Docker image..."
docker tag enterprise_app:latest <your-aws-account-id>.dkr.ecr.<your-region>.amazonaws.com/enterprise_app:latest

echo "Pushing Docker image to ECR..."
$(aws ecr get-login --no-include-email --region <your-region>)
docker push <your-aws-account-id>.dkr.ecr.<your-region>.amazonaws.com/enterprise_app:latest

# Deploy using AWS ECS or other orchestration service
echo "Deploying application..."
aws ecs update-service --cluster <your-cluster-name> --service <your-service-name> --force-new-deployment

echo "Deployment complete!"