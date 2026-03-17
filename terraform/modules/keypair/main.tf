resource "tls_private_key" "this" {
  algorithm = "RSA"
  rsa_bits  = 4096
}

resource "aws_key_pair" "this" {
  key_name   = "${var.prefix}-keypair"
  public_key = tls_private_key.this.public_key_openssh

  tags = {
    Name      = "${var.prefix}-keypair"
    Prefix    = var.prefix
    ManagedBy = "terraform"
  }
}

resource "local_file" "private_key" {
  content         = tls_private_key.this.private_key_pem
  filename        = "${path.root}/${var.prefix}-keypair.pem"
  file_permission = "0400"
}

# On Windows, restrict the .pem file to the current user only (equivalent of chmod 400).
# This null_resource re-runs whenever the key content changes (i.e., a new key pair is generated).
resource "null_resource" "key_permissions" {
  triggers = {
    key_content = sha256(tls_private_key.this.private_key_pem)
  }

  provisioner "local-exec" {
    # Use PowerShell so we get reliable path handling (backslashes) and
    # $env:USERNAME expansion without relying on cmd.exe quoting quirks.
    interpreter = ["PowerShell", "-Command"]
    command     = "icacls '${replace(abspath(local_file.private_key.filename), "/", "\\")}' /inheritance:r /grant:r ($env:USERNAME + ':R')"
  }

  depends_on = [local_file.private_key]
}
