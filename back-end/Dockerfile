# Red Hat Universal Base Image 9 — Python 3.12
# Enterprise-grade, RHEL-based, regularly CVE-patched, non-root by default (uid 1001),
# freely redistributable. Replaces python:3.12-slim.
FROM registry.access.redhat.com/ubi9/python-312:latest

# UBI9 Python images default WORKDIR is /opt/app-root/src and run as uid 1001 (non-root).
WORKDIR /opt/app-root/src

COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/
COPY server.py .

EXPOSE 8000

CMD ["python", "server.py"]
