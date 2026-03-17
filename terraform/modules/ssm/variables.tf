variable "prefix" {
  description = "Resource prefix. The SSM parameter will be created at /<prefix>/api-key."
  type        = string
}

variable "api_key" {
  description = "The API key value to store as an SSM SecureString parameter."
  type        = string
  sensitive   = true
}
