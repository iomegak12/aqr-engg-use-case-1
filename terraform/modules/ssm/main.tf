resource "aws_ssm_parameter" "api_key" {
  name        = "/${var.prefix}/api-key"
  description = "API key for the ${var.prefix} customer API service."
  type        = "SecureString"
  value       = var.api_key

  tags = {
    Name      = "${var.prefix}-api-key"
    Prefix    = var.prefix
    ManagedBy = "terraform"
  }
}
