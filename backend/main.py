from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import os
import json
from dotenv import load_dotenv

# Load env
load_dotenv()
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

app = FastAPI()

# ================================
# CORS
# ================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "🚀 MarketMind Backend Running Successfully"}


# ============================================================
# CAMPAIGN GENERATOR
# ============================================================

class CampaignRequest(BaseModel):
    product: str
    audience: str
    budget: str
    region: str | None = "Global"   # <-- FIX (optional now)


@app.post("/generate-campaign")
def generate_campaign(data: CampaignRequest):

    if not OPENROUTER_API_KEY:
        raise HTTPException(status_code=500, detail="API key missing")

    prompt = f"""
    Create a complete marketing campaign.

    Product: {data.product}
    Target Audience: {data.audience}
    Region: {data.region}
    Budget: {data.budget}
    """

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }

    json_data = {
        "model": "meta-llama/llama-3-8b-instruct",
        "messages": [{"role": "user", "content": prompt}]
    }

    try:
        response = httpx.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers=headers,
            json=json_data,
            timeout=60
        )

        print(response.text)   # DEBUG

        if response.status_code != 200:
            raise HTTPException(status_code=500, detail=response.text)

        result = response.json()

        output_text = result["choices"][0]["message"]["content"]

        return {"campaign_output": output_text}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



# ============================================================
# SALES PITCH
# ============================================================

class PitchRequest(BaseModel):
    product: str
    customer: str


@app.post("/sales-pitch")
def sales_pitch(data: PitchRequest):

    prompt = f"""
    Write a persuasive short sales pitch.

    Product: {data.product}
    Customer: {data.customer}
    """

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }

    json_data = {
        "model": "meta-llama/llama-3-8b-instruct",
        "messages": [{"role": "user", "content": prompt}]
    }

    response = httpx.post(
        "https://openrouter.ai/api/v1/chat/completions",
        headers=headers,
        json=json_data
    )

    result = response.json()
    output_text = result["choices"][0]["message"]["content"]

    return {"sales_pitch": output_text}


# ============================================================
# MARKET INSIGHTS
# ============================================================

class InsightRequest(BaseModel):
    product: str
    region: str
    audience: str


@app.post("/market-insights")
def market_insights(data: InsightRequest):

    prompt = f"""
    Provide market insights:

    Product: {data.product}
    Region: {data.region}
    Audience: {data.audience}

    Provide:
    - Trends
    - Competitors
    - Demand
    - Opportunities
    """

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }

    json_data = {
        "model": "meta-llama/llama-3-8b-instruct",
        "messages": [{"role": "user", "content": prompt}]
    }

    response = httpx.post(
        "https://openrouter.ai/api/v1/chat/completions",
        headers=headers,
        json=json_data
    )

    result = response.json()
    output_text = result["choices"][0]["message"]["content"]

    return {"market_insights": output_text}


# ============================================================
# LEAD SCORE
# ============================================================

class LeadRequest(BaseModel):
    age: int
    income: int
    interest: int
    visits: int


@app.post("/lead-score")
def lead_score(data: LeadRequest):

    score = 0

    if 23 <= data.age <= 40:
        score += 20
    elif 18 <= data.age <= 55:
        score += 12
    else:
        score += 6

    if data.income >= 80000:
        score += 20
    elif data.income >= 50000:
        score += 15
    elif data.income >= 25000:
        score += 10
    else:
        score += 5

    score += data.interest * 5

    if data.visits >= 12:
        score += 20
    elif data.visits >= 6:
        score += 15
    elif data.visits >= 2:
        score += 8
    else:
        score += 3

    score = min(score, 92)
    score = max(score, 10)

    category = (
        "🔥 High Conversion Lead" if score >= 75
        else "🙂 Medium Conversion Lead" if score >= 45
        else "❄ Low Conversion Lead"
    )

    return {
        "lead_score": score,
        "category": category,
        "prediction": f"{score}% probability of purchase"
    }
