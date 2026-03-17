@echo off
setlocal EnableDelayedExpansion

echo.
echo ============================================================
echo   Build ^& Push Docker Images to Amazon ECR
echo   Region : ap-south-1
echo ============================================================
echo.

:: ── Configuration ─────────────────────────────────────────────────────────────
set "REGION=ap-south-1"
set "API_REPO=ram-aqr-customer-api"
set "PORTAL_REPO=ram-customer-portal"

:: Jump past subroutine definitions to the main script body.
goto :main

:: ── Helper: ensure an ECR repository exists (create it if not) ─────────────────
:: Usage: call :ensure_ecr_repo <repo-name>
:ensure_ecr_repo
    aws ecr describe-repositories --repository-names "%~1" --region %REGION% >nul 2>&1
    if %ERRORLEVEL% neq 0 (
        echo        Repository '%~1' not found — creating it...
        aws ecr create-repository --repository-name "%~1" --region %REGION% --image-scanning-configuration scanOnPush=true
        if !ERRORLEVEL! neq 0 (
            echo ERROR: Failed to create ECR repository '%~1'.
            exit /b 1
        )
        echo        Repository '%~1' created.
    ) else (
        echo        Repository '%~1' already exists.
    )
    goto :eof

:main
:: ── Step 1: Resolve AWS account ID ─────────────────────────────────────────────
echo [1/7] Resolving AWS account ID...
for /f "usebackq tokens=*" %%i in (`aws sts get-caller-identity --query Account --output text`) do (
    set "ACCOUNT_ID=%%i"
)
if "!ACCOUNT_ID!"=="" (
    echo.
    echo ERROR: Could not retrieve AWS Account ID.
    echo        Make sure your AWS credentials are configured ^(run: aws configure^).
    exit /b 1
)
set "ECR_REGISTRY=!ACCOUNT_ID!.dkr.ecr.%REGION%.amazonaws.com"
echo        Account ID   : !ACCOUNT_ID!
echo        ECR Registry : !ECR_REGISTRY!
echo.

:: ── Step 2: Authenticate to ECR ───────────────────────────────────────────────
echo [2/7] Authenticating to Amazon ECR...
aws ecr get-login-password --region %REGION% | docker login --username AWS --password-stdin !ECR_REGISTRY!
if %ERRORLEVEL% neq 0 (
    echo ERROR: ECR authentication failed.
    exit /b 1
)
echo.

:: ── Move to workspace root (one level above terraform\) ───────────────────────
pushd "%~dp0.."

:: ── Step 3: Build customer-api ────────────────────────────────────────────────
echo [3/7] Building back-end image ^(%API_REPO%^)...
docker build ./back-end -t %API_REPO%:latest
if %ERRORLEVEL% neq 0 (
    echo ERROR: docker build failed for %API_REPO%.
    popd & exit /b 1
)
echo.

:: ── Step 4: Tag and push customer-api ─────────────────────────────────────────
echo [4/7] Tagging and pushing %API_REPO% to ECR...
echo        Ensuring ECR repository exists...
call :ensure_ecr_repo %API_REPO%
if %ERRORLEVEL% neq 0 ( popd & exit /b 1 )
docker tag %API_REPO%:latest !ECR_REGISTRY!/%API_REPO%:latest
docker push !ECR_REGISTRY!/%API_REPO%:latest
if %ERRORLEVEL% neq 0 (
    echo ERROR: docker push failed for %API_REPO%.
    popd & exit /b 1
)
echo.

:: ── Step 5: Build customer-portal ─────────────────────────────────────────────
echo [5/7] Building front-end image ^(%PORTAL_REPO%^)...
echo        VITE_API_BASE_URL=/api  ^(nginx proxies /api/ to customer-api:8000^)
docker build ./front-end --build-arg VITE_API_BASE_URL=/api -t %PORTAL_REPO%:latest
if %ERRORLEVEL% neq 0 (
    echo ERROR: docker build failed for %PORTAL_REPO%.
    popd & exit /b 1
)
echo.

:: ── Step 6: Tag and push customer-portal ──────────────────────────────────────
echo [6/7] Tagging and pushing %PORTAL_REPO% to ECR...
echo        Ensuring ECR repository exists...
call :ensure_ecr_repo %PORTAL_REPO%
if %ERRORLEVEL% neq 0 ( popd & exit /b 1 )
docker tag %PORTAL_REPO%:latest !ECR_REGISTRY!/%PORTAL_REPO%:latest
docker push !ECR_REGISTRY!/%PORTAL_REPO%:latest
if %ERRORLEVEL% neq 0 (
    echo ERROR: docker push failed for %PORTAL_REPO%.
    popd & exit /b 1
)
echo.

popd

:: ── Step 7: Summary ───────────────────────────────────────────────────────────
echo [7/7] All done.
echo.
echo ============================================================
echo   SUCCESS: Both images are in ECR
echo   API    : !ECR_REGISTRY!/%API_REPO%:latest
echo   Portal : !ECR_REGISTRY!/%PORTAL_REPO%:latest
echo ============================================================
echo.
echo Next steps:
echo   cd terraform
echo   terraform init
echo   terraform apply -var="api_key=YOUR_SECRET_KEY"
echo.

endlocal
