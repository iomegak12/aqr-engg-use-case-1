#!/usr/bin/env bash
# EC2 bootstrap script — rendered by Terraform templatefile().
# Terraform variables used: region, ecr_registry, ssm_parameter_name,
#                           docker_compose_content, prefix
set -euo pipefail

# Redirect all output to a log file so boot progress is visible via:
#   sudo cat /var/log/user-data.log
exec > >(tee /var/log/user-data.log) 2>&1

echo "==> [${prefix}] Starting EC2 bootstrap at $(date -u)"

# ── 1. System packages ────────────────────────────────────────────────────────
echo "==> Installing system packages..."
apt-get update -y
apt-get install -y \
  docker.io \
  awscli \
  curl \
  ca-certificates

# ── 2. Start Docker ───────────────────────────────────────────────────────────
echo "==> Enabling and starting Docker..."
systemctl enable docker
systemctl start docker

# Allow the ubuntu user to run Docker without sudo (takes effect on next login).
usermod -aG docker ubuntu

# ── 3. Docker Compose v2 plugin ───────────────────────────────────────────────
echo "==> Installing Docker Compose v2 plugin..."
mkdir -p /usr/local/lib/docker/cli-plugins
curl -fsSL \
  "https://github.com/docker/compose/releases/download/v2.24.6/docker-compose-linux-x86_64" \
  -o /usr/local/lib/docker/cli-plugins/docker-compose
chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
docker compose version

# ── 4. Create app directory ───────────────────────────────────────────────────
echo "==> Creating app directory..."
mkdir -p /home/ubuntu/app
chown ubuntu:ubuntu /home/ubuntu/app

# ── 5. Write docker-compose.yml ───────────────────────────────────────────────
# The heredoc marker is single-quoted ('COMPOSE_EOF') so the shell does not
# perform further variable expansion on the already-rendered YAML content.
echo "==> Writing docker-compose.yml..."
cat > /home/ubuntu/app/docker-compose.yml << 'COMPOSE_EOF'
${docker_compose_content}
COMPOSE_EOF
chown ubuntu:ubuntu /home/ubuntu/app/docker-compose.yml

# ── 6. Authenticate to ECR ────────────────────────────────────────────────────
echo "==> Logging in to Amazon ECR (${ecr_registry})..."
aws ecr get-login-password --region "${region}" \
  | docker login --username AWS --password-stdin "${ecr_registry}"

# ── 7. Fetch API key from SSM Parameter Store ────────────────────────────────
echo "==> Fetching API key from SSM..."
API_KEY="$(aws ssm get-parameter \
  --name "${ssm_parameter_name}" \
  --with-decryption \
  --region "${region}" \
  --query "Parameter.Value" \
  --output text)"

# ── 8. Write backend environment file ────────────────────────────────────────
echo "==> Writing .env.backend..."
cat > /home/ubuntu/app/.env.backend << ENV_HEREDOC
API_KEY=$API_KEY
RATE_LIMIT_ENABLED=false
RATE_LIMIT_RPM=100
CORS_ORIGINS=*
ENV_HEREDOC
chown ubuntu:ubuntu /home/ubuntu/app/.env.backend
chmod 600 /home/ubuntu/app/.env.backend

# ── 9. Pull images and start containers ──────────────────────────────────────
echo "==> Pulling images from ECR..."
cd /home/ubuntu/app
docker compose pull

echo "==> Starting containers..."
docker compose up -d

echo "==> [${prefix}] Bootstrap complete at $(date -u)"
echo "==> Access the portal at: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)"
