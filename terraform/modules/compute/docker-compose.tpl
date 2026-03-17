version: "3.8"

services:

  customer-api:
    image: ${customer_api_image}
    container_name: customer-api
    ports:
      - "8000:8000"
    env_file:
      - /home/ubuntu/app/.env.backend
    networks:
      - app-network
    healthcheck:
      test:
        - "CMD"
        - "python"
        - "-c"
        - "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 30s
    restart: unless-stopped

  customer-portal:
    image: ${customer_portal_image}
    container_name: customer-portal
    ports:
      - "80:80"
    networks:
      - app-network
    depends_on:
      customer-api:
        condition: service_healthy
    restart: unless-stopped

networks:
  app-network:
    driver: bridge
