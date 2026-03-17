output "key_name" {
  description = "Name of the AWS key pair."
  value       = aws_key_pair.this.key_name
}

output "private_key_path" {
  description = "Absolute path to the generated private key .pem file."
  value       = abspath(local_file.private_key.filename)
}
