variable "prefix" {
  description = "Prefix used for naming and tagging all AWS resources. Change this to namespace a different deployment."
  type        = string
  default     = "ram-aqr-engg"
}

variable "region" {
  description = "AWS region to deploy all resources into."
  type        = string
  default     = "ap-south-1"
}

variable "instance_type" {
  description = "EC2 instance type."
  type        = string
  default     = "t3.micro"
}

variable "vpc_cidr" {
  description = "CIDR block for the VPC."
  type        = string
  default     = "10.0.0.0/16"
}

variable "subnet_cidr" {
  description = "CIDR block for the public subnet."
  type        = string
  default     = "10.0.1.0/24"
}

variable "availability_zone" {
  description = "Availability zone for the public subnet."
  type        = string
  default     = "ap-south-1a"
}

variable "customer_api_repo_name" {
  description = "ECR repository name for the customer API backend image."
  type        = string
  default     = "ram-aqr-customer-api"
}

variable "customer_portal_repo_name" {
  description = "ECR repository name for the customer portal frontend image."
  type        = string
  default     = "ram-customer-portal"
}

variable "api_key" {
  description = "API key for the customer API. Stored in AWS SSM Parameter Store as a SecureString. Never commit this value — pass it at plan/apply time via -var or a gitignored secrets.tfvars file."
  type        = string
  sensitive   = true
}
