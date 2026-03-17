# ── Account-level data ───────────────────────────────────────────────────────
data "aws_caller_identity" "current" {}

locals {
  account_id   = data.aws_caller_identity.current.account_id
  ecr_registry = "${local.account_id}.dkr.ecr.${var.region}.amazonaws.com"
}

# ── VPC, subnet, IGW, route table ────────────────────────────────────────────
module "networking" {
  source = "./modules/networking"

  prefix            = var.prefix
  vpc_cidr          = var.vpc_cidr
  subnet_cidr       = var.subnet_cidr
  availability_zone = var.availability_zone
}

# ── Security group (SSH + HTTP) ───────────────────────────────────────────────
module "security" {
  source = "./modules/security"

  prefix = var.prefix
  vpc_id = module.networking.vpc_id
}

# ── SSH key pair ──────────────────────────────────────────────────────────────
module "keypair" {
  source = "./modules/keypair"

  prefix = var.prefix
}

# ── SSM Parameter Store (API key) ─────────────────────────────────────────────
module "ssm" {
  source = "./modules/ssm"

  prefix  = var.prefix
  api_key = var.api_key
}

# ── EC2 instance, IAM role, Elastic IP ───────────────────────────────────────
module "compute" {
  source = "./modules/compute"

  prefix                   = var.prefix
  region                   = var.region
  instance_type            = var.instance_type
  subnet_id                = module.networking.subnet_id
  security_group_id        = module.security.security_group_id
  key_name                 = module.keypair.key_name
  ecr_registry             = local.ecr_registry
  customer_api_image       = "${local.ecr_registry}/${var.customer_api_repo_name}:latest"
  customer_portal_image    = "${local.ecr_registry}/${var.customer_portal_repo_name}:latest"
  ssm_parameter_name       = module.ssm.parameter_name
  ssm_parameter_arn        = module.ssm.parameter_arn
  customer_api_repo_arn    = "arn:aws:ecr:${var.region}:${local.account_id}:repository/${var.customer_api_repo_name}"
  customer_portal_repo_arn = "arn:aws:ecr:${var.region}:${local.account_id}:repository/${var.customer_portal_repo_name}"
}
