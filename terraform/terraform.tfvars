# Non-secret deployment configuration.
# This file is safe to commit to source control.
#
# The sensitive variable 'api_key' is intentionally omitted here.
# Pass it at apply time using one of these methods:
#
#   Option A (recommended for CI/CD):
#     terraform apply -var="api_key=your-secret-value"
#
#   Option B (convenient for local development):
#     Copy terraform.tfvars.example to secrets.tfvars, fill in the value, then:
#     terraform apply -var-file="secrets.tfvars"
#     (secrets.tfvars is listed in .gitignore)

prefix                    = "ram-aqr-engg"
region                    = "ap-south-1"
instance_type             = "t3.micro"
vpc_cidr                  = "10.0.0.0/16"
subnet_cidr               = "10.0.1.0/24"
availability_zone         = "ap-south-1a"
customer_api_repo_name    = "ram-aqr-customer-api"
customer_portal_repo_name = "ram-customer-portal"
