output "elastic_ip" {
  description = "Elastic IP address associated with the EC2 instance."
  value       = module.compute.elastic_ip
}

output "ec2_instance_id" {
  description = "EC2 instance ID."
  value       = module.compute.instance_id
}

output "customer_api_ecr_url" {
  description = "ECR repository URL for the customer API image."
  value       = "${local.ecr_registry}/${var.customer_api_repo_name}"
}

output "customer_portal_ecr_url" {
  description = "ECR repository URL for the customer portal image."
  value       = "${local.ecr_registry}/${var.customer_portal_repo_name}"
}

output "ssh_key_file" {
  description = "Path to the generated SSH private key (.pem) file."
  value       = module.keypair.private_key_path
}

output "ssh_command" {
  description = "SSH command to connect to the EC2 instance."
  value       = "ssh -i ${module.keypair.private_key_path} ubuntu@${module.compute.elastic_ip}"
}

output "app_url" {
  description = "URL to access the customer portal."
  value       = "http://${module.compute.elastic_ip}"
}

output "api_url" {
  description = "URL to access the customer API via the nginx /api proxy."
  value       = "http://${module.compute.elastic_ip}/api"
}
