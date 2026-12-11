from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.crawler import crawl_website


app = FastAPI(
    title="Gogemai SEO Intelligence",
    description="Local SEO auditing platform for Gogemai.",
    version="0.2.0",
)


class CrawlRequest(BaseModel):
    max_pages: int = Field(default=20, ge=1, le=50)


@app.get("/")
def root():
    return {
        "application": "Gogemai SEO Intelligence",
        "status": "running",
        "version": "0.2.0",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "seo-intelligence-backend",
    }


@app.post("/api/crawl")
async def crawl(request: CrawlRequest):
    try:
        return await crawl_website(request.max_pages)
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Crawl failed: {str(exc)}",
        )
