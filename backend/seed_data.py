import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path
import os
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

async def seed_database():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    print("Clearing existing data...")
    await db.services.delete_many({})
    await db.portfolios.delete_many({})
    await db.testimonials.delete_many({})
    await db.blog_posts.delete_many({})
    
    print("Seeding services...")
    services = [
        {
            "id": "erp-implementation",
            "name": "ERP System Implementation",
            "category": "technology",
            "description": "Enterprise Resource Planning systems designed to streamline your business operations and improve efficiency.",
            "features": [
                "Custom ERP design and architecture",
                "Integration with existing systems",
                "Employee training and support",
                "Scalable cloud infrastructure",
                "Real-time analytics and reporting"
            ],
            "pricing_tiers": [
                {"name": "Basic", "price": 5000, "package_id": "erp_basic", "features": ["Up to 50 users", "Core modules", "Email support", "Basic training"], "recommended": False},
                {"name": "Professional", "price": 15000, "package_id": "erp_pro", "features": ["Up to 200 users", "All modules", "Priority support", "Advanced training", "Custom workflows"], "recommended": True},
                {"name": "Enterprise", "price": 50000, "package_id": "erp_enterprise", "features": ["Unlimited users", "Full customization", "24/7 support", "Dedicated team", "On-premise option"], "recommended": False}
            ],
            "image": "https://images.unsplash.com/photo-1761554845799-6aa2ef090925?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "custom-development",
            "name": "Custom Software Development",
            "category": "technology",
            "description": "Tailored software solutions built from the ground up to meet your unique business requirements.",
            "features": [
                "Full-stack web applications",
                "Mobile app development (iOS & Android)",
                "API development and integrations",
                "Database design and optimization",
                "Ongoing maintenance and updates"
            ],
            "pricing_tiers": [
                {"name": "Basic", "price": 3000, "package_id": "custom_dev_basic", "features": ["Simple web app", "Basic features", "3-month support", "Documentation"], "recommended": False},
                {"name": "Professional", "price": 8000, "package_id": "custom_dev_pro", "features": ["Complex application", "Advanced features", "6-month support", "API integration", "Testing"], "recommended": True},
                {"name": "Enterprise", "price": 25000, "package_id": "custom_dev_enterprise", "features": ["Enterprise solution", "Full customization", "1-year support", "Multiple platforms", "DevOps setup"], "recommended": False}
            ],
            "image": "https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "cloud-solutions",
            "name": "Cloud Solutions & Migration",
            "category": "technology",
            "description": "Seamless cloud infrastructure setup and migration services for scalable and reliable operations.",
            "features": [
                "Cloud architecture design",
                "AWS, Azure, GCP deployment",
                "Data migration services",
                "Security and compliance",
                "Cost optimization"
            ],
            "pricing_tiers": [
                {"name": "Basic", "price": 2000, "package_id": "cloud_basic", "features": ["Basic cloud setup", "Single platform", "Standard security", "Documentation"], "recommended": False},
                {"name": "Professional", "price": 6000, "package_id": "cloud_pro", "features": ["Advanced architecture", "Multi-platform", "Enhanced security", "Auto-scaling", "Monitoring"], "recommended": True},
                {"name": "Enterprise", "price": 20000, "package_id": "cloud_enterprise", "features": ["Complex migration", "Multi-cloud setup", "Enterprise security", "24/7 monitoring", "Disaster recovery"], "recommended": False}
            ],
            "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "video-editing",
            "name": "Professional Video Editing",
            "category": "creative",
            "description": "High-quality video editing services for corporate content, social media, advertisements, and YouTube.",
            "features": [
                "Corporate video production",
                "Social media content editing",
                "YouTube video optimization",
                "Color grading and effects",
                "Motion graphics integration"
            ],
            "pricing_tiers": [
                {"name": "Basic", "price": 500, "package_id": "video_basic", "features": ["Up to 5 min video", "Basic editing", "2 revisions", "HD export"], "recommended": False},
                {"name": "Professional", "price": 1500, "package_id": "video_pro", "features": ["Up to 15 min video", "Advanced editing", "5 revisions", "4K export", "Color grading"], "recommended": True},
                {"name": "Premium", "price": 5000, "package_id": "video_premium", "features": ["Unlimited length", "Full production", "Unlimited revisions", "8K export", "Motion graphics"], "recommended": False}
            ],
            "image": "https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "audio-production",
            "name": "Audio Production & Podcasting",
            "category": "creative",
            "description": "Professional audio editing, podcast production, and music creation services.",
            "features": [
                "Podcast editing and production",
                "Voice-over recording",
                "Music mixing and mastering",
                "Sound design",
                "Audio restoration"
            ],
            "pricing_tiers": [
                {"name": "Basic", "price": 300, "package_id": "audio_basic", "features": ["1 hour audio", "Basic editing", "Noise reduction", "MP3 export"], "recommended": False},
                {"name": "Professional", "price": 1000, "package_id": "audio_pro", "features": ["3 hours audio", "Advanced editing", "Music bed", "Multi-format export", "Mixing"], "recommended": True},
                {"name": "Premium", "price": 3000, "package_id": "audio_premium", "features": ["Unlimited audio", "Full production", "Custom music", "Mastering", "Distribution"], "recommended": False}
            ],
            "image": "https://images.unsplash.com/photo-1520865649274-dfc80824ab25?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "digital-marketing",
            "name": "Digital Marketing Campaigns",
            "category": "marketing",
            "description": "Comprehensive digital marketing services to grow your online presence and drive conversions.",
            "features": [
                "Social media marketing",
                "Google & Meta advertising",
                "SEO optimization",
                "Content marketing strategy",
                "Analytics and reporting"
            ],
            "pricing_tiers": [
                {"name": "Basic", "price": 1000, "package_id": "marketing_basic", "features": ["2 platforms", "Basic campaigns", "Monthly report", "Email support"], "recommended": False},
                {"name": "Professional", "price": 3000, "package_id": "marketing_pro", "features": ["5 platforms", "Advanced campaigns", "Weekly reports", "Phone support", "A/B testing"], "recommended": True},
                {"name": "Enterprise", "price": 10000, "package_id": "marketing_enterprise", "features": ["All platforms", "Full-service", "Daily reports", "Dedicated manager", "Custom strategy"], "recommended": False}
            ],
            "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.services.insert_many(services)
    
    print("Seeding portfolios...")
    portfolios = [
        {
            "id": "portfolio-1",
            "title": "Enterprise ERP System for Global Manufacturer",
            "category": "technology",
            "description": "Implemented a comprehensive ERP system for a manufacturing company with operations in 15 countries.",
            "images": ["https://images.unsplash.com/photo-1761554845799-6aa2ef090925?crop=entropy&cs=srgb&fm=jpg&q=85"],
            "client": "GlobalTech Manufacturing",
            "results": "40% efficiency increase",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "portfolio-2",
            "title": "Brand Video Campaign for Tech Startup",
            "category": "creative",
            "description": "Produced a series of engaging brand videos for a fintech startup's Series A launch.",
            "images": ["https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=srgb&fm=jpg&q=85"],
            "client": "FinanceFlow Inc.",
            "results": "2M+ video views",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "portfolio-3",
            "title": "Multi-Channel Marketing for E-commerce Brand",
            "category": "marketing",
            "description": "Executed a comprehensive digital marketing strategy across social media, search, and display networks.",
            "images": ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85"],
            "client": "StyleHub Retail",
            "results": "300% ROI increase",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "portfolio-4",
            "title": "Cloud Migration for Financial Services",
            "category": "technology",
            "description": "Migrated legacy infrastructure to AWS with zero downtime for a financial services company.",
            "images": ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85"],
            "client": "SecureBank Corp",
            "results": "60% cost reduction",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.portfolios.insert_many(portfolios)
    
    print("Seeding testimonials...")
    testimonials = [
        {
            "id": "testimonial-1",
            "client_name": "Sarah Johnson",
            "company": "TechVision Inc.",
            "rating": 5,
            "text": "TechSolutions transformed our business operations with their ERP system. The team was professional, responsive, and delivered beyond our expectations.",
            "image": None,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "testimonial-2",
            "client_name": "Michael Chen",
            "company": "CreativeWorks Studio",
            "rating": 5,
            "text": "Outstanding video production quality! Our brand videos look absolutely stunning and have significantly increased our engagement rates.",
            "image": None,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": "testimonial-3",
            "client_name": "Emily Rodriguez",
            "company": "MarketPro Solutions",
            "rating": 5,
            "text": "The digital marketing campaigns delivered exceptional results. We saw a 400% increase in qualified leads within the first three months.",
            "image": None,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.testimonials.insert_many(testimonials)
    
    print("Seeding blog posts...")
    blog_posts = [
        {
            "id": "blog-1",
            "title": "The Future of Enterprise Resource Planning: AI and Automation",
            "excerpt": "Discover how artificial intelligence and automation are revolutionizing ERP systems for modern businesses.",
            "content": "Enterprise Resource Planning systems have come a long way from their origins in the 1990s. Today's ERP solutions are increasingly powered by AI and automation, enabling businesses to operate more efficiently than ever before.\n\nThe integration of machine learning algorithms allows modern ERP systems to predict inventory needs, optimize supply chains, and provide actionable insights from vast amounts of data. Automation reduces manual data entry and minimizes human error, freeing up employees to focus on strategic tasks.\n\nKey trends shaping the future of ERP include:\n\n1. Cloud-native architecture for scalability and accessibility\n2. Real-time analytics for data-driven decision making\n3. Mobile-first design for on-the-go access\n4. Integration with IoT devices for enhanced monitoring\n5. AI-powered predictive maintenance and forecasting\n\nBusinesses that embrace these innovations will gain a significant competitive advantage in the digital economy.",
            "author": "David Thompson",
            "category": "Technology",
            "published_date": datetime.now(timezone.utc).isoformat(),
            "image": "https://images.unsplash.com/photo-1761554845799-6aa2ef090925?crop=entropy&cs=srgb&fm=jpg&q=85"
        },
        {
            "id": "blog-2",
            "title": "Video Marketing Trends for 2025: What Brands Need to Know",
            "excerpt": "Stay ahead of the curve with these essential video marketing trends that will dominate the digital landscape.",
            "content": "Video content continues to dominate digital marketing, with studies showing that consumers prefer video over any other content format. As we move through 2025, several key trends are shaping how brands create and distribute video content.\n\nShort-form video platforms like TikTok and Instagram Reels have changed the game, requiring brands to tell compelling stories in 15-60 seconds. Meanwhile, long-form content on YouTube remains crucial for building deeper connections with audiences.\n\nTop video marketing trends for 2025:\n\n1. Interactive and shoppable videos that drive direct conversions\n2. User-generated content for authenticity and trust\n3. Live streaming for real-time engagement\n4. Vertical video optimized for mobile viewing\n5. AI-generated personalized video content\n6. Behind-the-scenes content for transparency\n\nSuccessful brands will balance production quality with authenticity, creating videos that resonate emotionally while driving measurable business results.",
            "author": "Jessica Martinez",
            "category": "Creative",
            "published_date": datetime.now(timezone.utc).isoformat(),
            "image": "https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=srgb&fm=jpg&q=85"
        },
        {
            "id": "blog-3",
            "title": "Maximizing ROI with Data-Driven Digital Marketing",
            "excerpt": "Learn how to leverage analytics and data insights to optimize your marketing campaigns for better returns.",
            "content": "In today's competitive digital landscape, gut feelings and intuition are no longer enough. Successful marketing campaigns are built on solid data and continuous optimization.\n\nData-driven marketing means using customer data, market research, and performance analytics to guide every decision. This approach ensures that marketing budgets are spent efficiently on strategies that actually work.\n\nEssential strategies for data-driven marketing:\n\n1. Set clear, measurable KPIs aligned with business goals\n2. Implement comprehensive tracking across all channels\n3. Use A/B testing to optimize every element\n4. Leverage customer segmentation for personalized messaging\n5. Analyze customer journey data to identify friction points\n6. Monitor competitor strategies and market trends\n\nCompanies that embrace data-driven marketing typically see 15-20% higher ROI compared to those relying on traditional approaches. The key is not just collecting data, but turning insights into actionable strategies.",
            "author": "Robert Kim",
            "category": "Marketing",
            "published_date": datetime.now(timezone.utc).isoformat(),
            "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85"
        }
    ]
    await db.blog_posts.insert_many(blog_posts)
    
    print("Database seeded successfully!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
