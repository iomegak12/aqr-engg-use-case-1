variable "prefix" {
  description = "Resource prefix for naming and tagging."
  type        = string
}

variable "vpc_id" {
  description = "ID of the VPC in which to create the security group."
  type        = string
}
