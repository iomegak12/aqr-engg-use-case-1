output "parameter_name" {
  description = "Full SSM parameter name (e.g. /ram-aqr-engg/api-key)."
  value       = aws_ssm_parameter.api_key.name
}

output "parameter_arn" {
  description = "ARN of the SSM parameter (used in IAM policies)."
  value       = aws_ssm_parameter.api_key.arn
}
