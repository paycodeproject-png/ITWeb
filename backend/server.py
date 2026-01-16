from fastapi import FastAPI, APIRouter, HTTPException, Request, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Service packages for pricing
SERVICE_PACKAGES = {
    "erp_basic": {"name": "ERP Basic", "price": 5000.00, "currency": "usd"},
    "erp_pro": {"name": "ERP Professional", "price": 15000.00, "currency": "usd"},
    "erp_enterprise": {"name": "ERP Enterprise", "price": 50000.00, "currency": "usd"},
    "custom_dev_basic": {"name": "Custom Development Basic", "price": 3000.00, "currency": "usd"},
    "custom_dev_pro": {"name": "Custom Development Pro", "price": 8000.00, "currency": "usd"},
    "custom_dev_enterprise": {"name": "Custom Development Enterprise", "price": 25000.00, "currency": "usd"},
    "cloud_basic": {"name": "Cloud Solutions Basic", "price": 2000.00, "currency": "usd"},
    "cloud_pro": {"name": "Cloud Solutions Pro", "price": 6000.00, "currency": "usd"},
    "cloud_enterprise": {"name": "Cloud Solutions Enterprise", "price": 20000.00, "currency": "usd"},
    "video_basic": {"name": "Video Editing Basic", "price": 500.00, "currency": "usd"},
    "video_pro": {"name": "Video Editing Pro", "price": 1500.00, "currency": "usd"},
    "video_premium": {"name": "Video Editing Premium", "price": 5000.00, "currency": "usd"},
    "audio_basic": {"name": "Audio Production Basic", "price": 300.00, "currency": "usd"},
    "audio_pro": {"name": "Audio Production Pro", "price": 1000.00, "currency": "usd"},
    "audio_premium": {"name": "Audio Production Premium", "price": 3000.00, "currency": "usd"},
    "marketing_basic": {"name": "Digital Marketing Basic", "price": 1000.00, "currency": "usd"},
    "marketing_pro": {"name": "Digital Marketing Pro", "price": 3000.00, "currency": "usd"},
    "marketing_enterprise": {"name": "Digital Marketing Enterprise", "price": 10000.00, "currency": "usd"},
}

# Pydantic Models
class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    description: str
    features: List[str]
    pricing_tiers: List[Dict]
    image: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Portfolio(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    category: str
    description: str
    images: List[str]
    client: str
    results: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    company: str
    rating: int
    text: str
    image: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content: str
    excerpt: str
    author: str
    category: str
    published_date: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    image: str

class ContactRequest(BaseModel):
    name: str
    email: str
    company: Optional[str] = None
    message: str
    service_interest: Optional[str] = None

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str] = None
    message: str
    service_interest: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ChatRequest(BaseModel):
    message: str
    session_id: str

class ChatResponse(BaseModel):
    response: str
    session_id: str

class CheckoutRequest(BaseModel):
    package_id: str
    origin_url: str

class PaymentTransaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    session_id: str
    amount: float
    currency: str
    status: str
    payment_status: str
    user_email: Optional[str] = None
    package_id: str
    metadata: Dict
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# API Routes
@api_router.get("/")
async def root():
    return {"message": "IT Solutions & Creative Services API"}

@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({}, {"_id": 0}).to_list(100)
    return services

@api_router.get("/services/{service_id}", response_model=Service)
async def get_service(service_id: str):
    service = await db.services.find_one({"id": service_id}, {"_id": 0})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return service

@api_router.get("/services/category/{category}", response_model=List[Service])
async def get_services_by_category(category: str):
    services = await db.services.find({"category": category}, {"_id": 0}).to_list(100)
    return services

@api_router.get("/portfolio", response_model=List[Portfolio])
async def get_portfolios():
    portfolios = await db.portfolios.find({}, {"_id": 0}).to_list(100)
    return portfolios

@api_router.get("/portfolio/{portfolio_id}", response_model=Portfolio)
async def get_portfolio(portfolio_id: str):
    portfolio = await db.portfolios.find_one({"id": portfolio_id}, {"_id": 0})
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio

@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    testimonials = await db.testimonials.find({}, {"_id": 0}).to_list(100)
    return testimonials

@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts():
    blog_posts = await db.blog_posts.find({}, {"_id": 0}).sort("published_date", -1).to_list(100)
    return blog_posts

@api_router.get("/blog/{post_id}", response_model=BlogPost)
async def get_blog_post(post_id: str):
    blog_post = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    if not blog_post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return blog_post

@api_router.post("/contact", response_model=Contact)
async def create_contact(contact_request: ContactRequest):
    contact = Contact(**contact_request.model_dump())
    doc = contact.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contacts.insert_one(doc)
    return contact

@api_router.post("/chat/recommendations", response_model=ChatResponse)
async def chat_recommendations(chat_request: ChatRequest):
    try:
        api_key = os.environ.get('EMERGENT_LLM_KEY')
        if not api_key:
            raise HTTPException(status_code=500, detail="API key not configured")
        
        system_message = """You are an expert AI assistant for an IT solutions and creative services company. 
        
        Our services include:
        
        Technology Solutions:
        - ERP system design & implementation
        - Custom system architecture & software development
        - Cloud solutions & integrations
        - CRM, CMS, and enterprise automation
        
        Creative Services:
        - Video editing (corporate, social media, ads, YouTube)
        - Audio editing & podcast production
        - Music production, mixing & mastering
        - Motion graphics & visual storytelling
        
        Digital Marketing:
        - Social media marketing & management
        - Performance ads (Google, Meta, TikTok)
        - SEO & content marketing
        - Brand strategy & online growth consulting
        
        Analyze the user's needs and recommend the most suitable services. Be professional, helpful, and concise."""
        
        chat = LlmChat(
            api_key=api_key,
            session_id=chat_request.session_id,
            system_message=system_message
        ).with_model("openai", "gpt-5.2")
        
        user_message = UserMessage(text=chat_request.message)
        response = await chat.send_message(user_message)
        
        return ChatResponse(
            response=response,
            session_id=chat_request.session_id
        )
    except Exception as e:
        logging.error(f"Chat error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Chat service error: {str(e)}")

@api_router.post("/checkout/session", response_model=CheckoutSessionResponse)
async def create_checkout(checkout_request: CheckoutRequest, request: Request):
    try:
        if checkout_request.package_id not in SERVICE_PACKAGES:
            raise HTTPException(status_code=400, detail="Invalid package")
        
        package = SERVICE_PACKAGES[checkout_request.package_id]
        amount = package["price"]
        currency = package["currency"]
        
        success_url = f"{checkout_request.origin_url}/payment-success?session_id={{CHECKOUT_SESSION_ID}}"
        cancel_url = f"{checkout_request.origin_url}/payment-cancel"
        
        api_key = os.environ.get('STRIPE_API_KEY')
        host_url = str(request.base_url)
        webhook_url = f"{host_url}api/webhook/stripe"
        
        stripe_checkout = StripeCheckout(api_key=api_key, webhook_url=webhook_url)
        
        checkout_session_request = CheckoutSessionRequest(
            amount=amount,
            currency=currency,
            success_url=success_url,
            cancel_url=cancel_url,
            metadata={
                "package_id": checkout_request.package_id,
                "package_name": package["name"]
            }
        )
        
        session = await stripe_checkout.create_checkout_session(checkout_session_request)
        
        transaction = PaymentTransaction(
            session_id=session.session_id,
            amount=amount,
            currency=currency,
            status="pending",
            payment_status="pending",
            package_id=checkout_request.package_id,
            metadata=checkout_session_request.metadata
        )
        
        doc = transaction.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.payment_transactions.insert_one(doc)
        
        return session
    except Exception as e:
        logging.error(f"Checkout error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Checkout error: {str(e)}")

@api_router.get("/checkout/status/{session_id}", response_model=CheckoutStatusResponse)
async def get_checkout_status(session_id: str):
    try:
        api_key = os.environ.get('STRIPE_API_KEY')
        stripe_checkout = StripeCheckout(api_key=api_key, webhook_url="")
        
        status_response = await stripe_checkout.get_checkout_status(session_id)
        
        existing_transaction = await db.payment_transactions.find_one(
            {"session_id": session_id}, {"_id": 0}
        )
        
        if existing_transaction and existing_transaction.get("payment_status") != "paid":
            if status_response.payment_status == "paid":
                await db.payment_transactions.update_one(
                    {"session_id": session_id},
                    {"$set": {
                        "status": status_response.status,
                        "payment_status": status_response.payment_status
                    }}
                )
        
        return status_response
    except Exception as e:
        logging.error(f"Status check error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Status check error: {str(e)}")

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request, stripe_signature: str = Header(None)):
    try:
        body = await request.body()
        api_key = os.environ.get('STRIPE_API_KEY')
        stripe_checkout = StripeCheckout(api_key=api_key, webhook_url="")
        
        webhook_response = await stripe_checkout.handle_webhook(body, stripe_signature)
        
        if webhook_response.payment_status == "paid":
            existing_transaction = await db.payment_transactions.find_one(
                {"session_id": webhook_response.session_id}, {"_id": 0}
            )
            
            if existing_transaction and existing_transaction.get("payment_status") != "paid":
                await db.payment_transactions.update_one(
                    {"session_id": webhook_response.session_id},
                    {"$set": {
                        "payment_status": webhook_response.payment_status
                    }}
                )
        
        return {"status": "success"}
    except Exception as e:
        logging.error(f"Webhook error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
