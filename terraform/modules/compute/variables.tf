variable "prefix" {
  description = "Resource prefix for naming and tagging."
  type        = string
}

variable "region" {
  description = "AWS region."
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type."
  type        = string
}

variable "subnet_id" {
  description = "ID of the public subnet to launch the instance in."
  type        = string
}

variable "security_group_id" {
  description = "ID of the security group to attach to the instance."
  type        = string
}

variable "key_name" {
  description = "Name of the AWS key pair for SSH access."
  type        = string
}

variable "ecr_registry" {
  description = "ECR registry hostname (e.g. 123456789.dkr.ecr.ap-south-1.amazonaws.com)."
  type        = string
}

variable "customer_api_image" {
  description = "Full ECR image URI for the customer API (including tag)."
  type        = string
}

variable "customer_portal_image" {
  description = "Full ECR image URI for the customer portal (including tag)."
  type        = string
}

variable "ssm_parameter_name" {
  description = "SSM parameter name to fetch the API key from at instance boot."
  type        = string
}

variable "ssm_parameter_arn" {
  description = "ARN of the SSM parameter (used in IAM policy)."
  type        = string
}

variable "customer_api_repo_arn" {
  description = "ARN of the customer API ECR repository (used in IAM policy)."
  type        = string
}

variable "customer_portal_repo_arn" {
  description = "ARN of the customer portal ECR repository (used in IAM policy)."
  type        = string
}
