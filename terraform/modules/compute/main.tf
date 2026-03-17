# ── Ubuntu 22.04 LTS (Jammy) AMI ─────────────────────────────────────────────
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"] # Canonical

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

# ── IAM role for EC2 ──────────────────────────────────────────────────────────
resource "aws_iam_role" "ec2_role" {
  name = "${var.prefix}-ec2-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Action    = "sts:AssumeRole"
      Principal = { Service = "ec2.amazonaws.com" }
    }]
  })

  tags = {
    Name      = "${var.prefix}-ec2-role"
    Prefix    = var.prefix
    ManagedBy = "terraform"
  }
}

# Policy: pull images from both ECR repositories
resource "aws_iam_role_policy" "ecr_access" {
  name = "${var.prefix}-ecr-access"
  role = aws_iam_role.ec2_role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid      = "ECRAuthToken"
        Effect   = "Allow"
        Action   = ["ecr:GetAuthorizationToken"]
        Resource = ["*"]
      },
      {
        Sid    = "ECRPull"
        Effect = "Allow"
        Action = [
          "ecr:BatchCheckLayerAvailability",
          "ecr:GetDownloadUrlForLayer",
          "ecr:BatchGetImage",
        ]
        Resource = [
          var.customer_api_repo_arn,
          var.customer_portal_repo_arn,
        ]
      }
    ]
  })
}

# Policy: read the API key SecureString from SSM (includes KMS decrypt on the AWS-managed key)
resource "aws_iam_role_policy" "ssm_access" {
  name = "${var.prefix}-ssm-access"
  role = aws_iam_role.ec2_role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid      = "SSMGetParameter"
        Effect   = "Allow"
        Action   = ["ssm:GetParameter"]
        Resource = [var.ssm_parameter_arn]
      },
      {
        # Required to decrypt SecureString values that use the AWS-managed SSM KMS key.
        Sid      = "KMSDecryptForSSM"
        Effect   = "Allow"
        Action   = ["kms:Decrypt"]
        Resource = ["*"]
      }
    ]
  })
}

resource "aws_iam_instance_profile" "this" {
  name = "${var.prefix}-ec2-profile"
  role = aws_iam_role.ec2_role.name

  tags = {
    Name      = "${var.prefix}-ec2-profile"
    Prefix    = var.prefix
    ManagedBy = "terraform"
  }
}

# ── Pre-render docker-compose content so it can be embedded in user_data ──────
locals {
  docker_compose_content = templatefile("${path.module}/docker-compose.tpl", {
    customer_api_image    = var.customer_api_image
    customer_portal_image = var.customer_portal_image
  })
}

# ── EC2 instance ──────────────────────────────────────────────────────────────
resource "aws_instance" "this" {
  ami                    = data.aws_ami.ubuntu.id
  instance_type          = var.instance_type
  subnet_id              = var.subnet_id
  vpc_security_group_ids = [var.security_group_id]
  key_name               = var.key_name
  iam_instance_profile   = aws_iam_instance_profile.this.name

  # Replacing user_data forces instance recreation so the new config is applied.
  user_data_replace_on_change = true

  user_data = templatefile("${path.module}/user_data.sh.tpl", {
    region                 = var.region
    ecr_registry           = var.ecr_registry
    ssm_parameter_name     = var.ssm_parameter_name
    docker_compose_content = local.docker_compose_content
    prefix                 = var.prefix
  })

  # Ensure both IAM policies are fully attached before the instance boots.
  # Without this, user_data runs before ecr:GetAuthorizationToken is permitted.
  depends_on = [
    aws_iam_role_policy.ecr_access,
    aws_iam_role_policy.ssm_access,
  ]

  tags = {
    Name      = "${var.prefix}-ec2"
    Prefix    = var.prefix
    ManagedBy = "terraform"
  }
}

# ── Elastic IP ────────────────────────────────────────────────────────────────
resource "aws_eip" "this" {
  domain = "vpc"

  tags = {
    Name      = "${var.prefix}-eip"
    Prefix    = var.prefix
    ManagedBy = "terraform"
  }
}

resource "aws_eip_association" "this" {
  instance_id   = aws_instance.this.id
  allocation_id = aws_eip.this.id
}
