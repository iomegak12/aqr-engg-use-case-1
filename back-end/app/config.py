from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    API_KEY: str
    RATE_LIMIT_ENABLED: bool = False
    RATE_LIMIT_RPM: int = 100
    # Comma-separated list of allowed CORS origins.
    # Use * to allow all origins (e.g. during local development).
    # Example: CORS_ORIGINS=http://localhost:3000,https://app.example.com
    CORS_ORIGINS: str = "*"

    @property
    def cors_origins_list(self) -> list[str]:
        """Parse CORS_ORIGINS into a list, stripping whitespace."""
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]


settings = Settings()
