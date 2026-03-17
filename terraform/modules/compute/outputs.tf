output "instance_id" {
  description = "EC2 instance ID."
  value       = aws_instance.this.id
}

output "elastic_ip" {
  description = "Elastic IP address associated with the instance."
  value       = aws_eip.this.public_ip
}

output "public_dns" {
  description = "Public DNS hostname of the Elastic IP."
  value       = aws_eip.this.public_dns
}
