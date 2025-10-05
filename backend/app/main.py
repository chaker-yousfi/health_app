
import os
import re
import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Import AI Orchestrator - FIX THE IMPORT PATH
try:
    from app.agents.orchestrator import AgentOrchestrator
    orchestrator_available = True
except ImportError as e:
    print(f"⚠️  Warning: Could not import orchestrator: {e}")
    orchestrator_available = False
    orchestrator = None

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="HealthApp Assistant API",
    description="AI-powered healthcare service navigation system",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Initialize AI Orchestrator
try:
    orchestrator = AgentOrchestrator()
    print("✓ Agent Orchestrator initialized")
except Exception as e:
    print(f"⚠️  Warning: Could not initialize orchestrator: {e}")
    orchestrator = None

# CORS Configuration - IMPORTANT for frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== Pydantic Models ====================

class ChatMessage(BaseModel):
    """Request model for chat endpoint - matches frontend"""
    message: str
    session_id: str
    user_id: Optional[str] = None  # ok
    metadata: Optional[Dict[str, Any]] = None

class ChatResponse(BaseModel):
    """Response model for chat endpoint - matches frontend expectations"""
    message: str
    type: str = "text"
    metadata: Optional[Dict[str, Any]] = None
    session_id: str
    timestamp: str

class ServiceInfo(BaseModel):
    """Service information model"""
    id: str
    name: str
    icon: str
    description: str
    category: str
    active: bool = True

# ==================== In-Memory Storage ====================

sessions_store: Dict[str, Dict[str, Any]] = {}
conversations_store: Dict[str, List[Dict[str, Any]]] = {}

# ==================== Healthcare Services Configuration ====================

HEALTHCARE_SERVICES = {
    "rpm": {
        "id": "rpm",
        "name": "Remote Patient Monitoring",
        "icon": "🩺",
        "description": "Track chronic conditions with smart devices",
        "category": "monitoring",
        "active": True
    },
    "telehealth": {
        "id": "telehealth",
        "name": "Telehealth / Virtual Care",
        "icon": "💻",
        "description": "Connect with doctors online",
        "category": "consultation",
        "active": True
    },
    "insurance": {
        "id": "insurance",
        "name": "Insurance Enrollment",
        "icon": "🛡️",
        "description": "Find the right health insurance",
        "category": "insurance",
        "active": True
    },
    "pharmacy": {
        "id": "pharmacy",
        "name": "Pharmacy Savings",
        "icon": "💊",
        "description": "Save on prescription medications",
        "category": "pharmacy",
        "active": True
    },
    "wellness": {
        "id": "wellness",
        "name": "Wellness Programs",
        "icon": "🌟",
        "description": "Weight management & prevention",
        "category": "wellness",
        "active": True
    },
    "emergency": {
        "id": "emergency",
        "name": "Emergency Screening",
        "icon": "🚨",
        "description": "Immediate health concern triage",
        "category": "emergency",
        "active": True
    }
}

# ==================== Helper Functions ====================

def get_or_create_session(session_id: str) -> Dict[str, Any]:
    """Get or create a session"""
    if session_id not in sessions_store:
        sessions_store[session_id] = {
            "id": session_id,
            "created_at": datetime.now().isoformat(),
            "user_data": {},
            "current_service": None,
            "assessment_progress": {},
            "last_question": None
        }
        conversations_store[session_id] = []
    return sessions_store[session_id]

def save_message(session_id: str, role: str, content: str, metadata: Optional[Dict] = None):
    """Save a message to conversation history"""
    if session_id not in conversations_store:
        conversations_store[session_id] = []
    
    conversations_store[session_id].append({
        "id": str(uuid.uuid4()),
        "role": role,
        "content": content,
        "metadata": metadata or {},
        "timestamp": datetime.now().isoformat()
    })

def detect_service_from_message(message: str) -> Optional[str]:
    """Detect which service user is interested in"""
    message_lower = message.lower()
    
    service_keywords = {
        "rpm": ["remote", "monitoring", "device", "track", "chronic", "blood pressure", "glucose"],
        "telehealth": ["telehealth", "virtual", "doctor", "online", "video", "appointment", "consultation"],
        "insurance": ["insurance", "coverage", "plan", "enroll", "uninsured", "medicaid", "medicare"],
        "pharmacy": ["pharmacy", "medication", "prescription", "drug", "pills", "medicine"],
        "wellness": ["wellness", "weight", "prevention", "diet", "fitness", "healthy", "lifestyle"],
    }
    
    for service_id, keywords in service_keywords.items():
        if any(keyword in message_lower for keyword in keywords):
            return service_id
    
    return None

def assess_eligibility(service_id: str, user_data: Dict[str, Any]) -> Dict[str, Any]:
    """Assess eligibility based on collected data"""
    score = 0
    max_score = 100
    reasons = []
    positive_factors = []
    
    # Basic scoring logic
    if user_data.get("age"):
        score += 20
        positive_factors.append("Age information provided")
    
    if service_id == "rpm":
        if user_data.get("chronic_conditions"):
            score += 30
            positive_factors.append("Has chronic health conditions")
        if user_data.get("device_access"):
            score += 25
            positive_factors.append("Has device access")
        if user_data.get("insurance_status"):
            score += 25
            positive_factors.append("Has insurance coverage")
    
    elif service_id == "telehealth":
        if user_data.get("state"):
            score += 30
            positive_factors.append(f"Resides in {user_data['state']}")
        if user_data.get("device_access"):
            score += 35
            positive_factors.append("Has camera-enabled device")
        if user_data.get("internet_access"):
            score += 35
            positive_factors.append("Has internet connectivity")
    
    elif service_id == "insurance":
        if user_data.get("insurance_status") == False or user_data.get("insurance_status") == "no":
            score += 50
            positive_factors.append("Currently uninsured")
        if user_data.get("state"):
            score += 30
            positive_factors.append("State information provided")
        if user_data.get("household_income"):
            score += 20
            positive_factors.append("Income information provided")
    
    elif service_id == "pharmacy":
        if user_data.get("takes_medications"):
            score += 50
            positive_factors.append("Takes prescription medications")
        if user_data.get("medication_costs"):
            score += 50
            positive_factors.append("Medication costs are a concern")
    
    elif service_id == "wellness":
        if user_data.get("age"):
            score += 40
            positive_factors.append("Eligible age range")
        if user_data.get("wellness_goals"):
            score += 60
            positive_factors.append("Has clear wellness goals")
    
    # Determine eligibility
    eligible = score >= 70
    
    if not eligible and score < 50:
        reasons.append("Insufficient information provided")
    if not eligible and score >= 50:
        reasons.append("Some requirements not met")
    
    return {
        "eligible": eligible,
        "score": round(score, 1),
        "reasons": reasons,
        "positive_factors": positive_factors,
        "recommendation": (
            "Highly Recommended" if score >= 90 else
            "Recommended" if score >= 70 else
            "May Qualify" if score >= 50 else
            "Limited Eligibility"
        )
    }

# ==================== API Endpoints ====================

@app.get("/")
async def root():
    """Root endpoint - Health check"""
    return {
        "service": "HealthApp Assistant API",
        "version": "2.0.0",
        "status": "healthy",
        "message": "Welcome to HealthApp Assistant!",
        "docs": "/docs",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/health")
async def health_check():
    """Detailed health check endpoint"""
    gemini_configured = bool(os.getenv("GEMINI_API_KEY")) and os.getenv("GEMINI_API_KEY") != "your_gemini_api_key_here"
    
    return {
        "status": "healthy",
        "database": "in-memory",
        "gemini_api": "configured" if gemini_configured else "not configured",
        "orchestrator": "active" if orchestrator else "inactive",
        "active_sessions": len(sessions_store),
        "total_conversations": sum(len(conv) for conv in conversations_store.values()),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/services")
async def get_services():
    """Get all available healthcare services - Frontend expects this format"""
    return [ServiceInfo(**service) for service in HEALTHCARE_SERVICES.values()]

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatMessage):
    print("🔹 /api/chat received:", request.dict())

    """
    Main chat endpoint - handles all user messages
    This is what the frontend calls!
    """
    try:
        # Get or create session
        session = get_or_create_session(request.session_id)
        user_message = (request.message or "").strip()

        # Save user message
        save_message(request.session_id, "user", user_message)

        # Detect service if not already assigned
        if not session.get("current_service"):
            detected_service = detect_service_from_message(user_message)
            if detected_service:
                session["current_service"] = detected_service
                print(f"🎯 Detected service: {detected_service}")

        # Default response
        response_message = "How can I help you?"
        response_type = "text"
        response_metadata: dict = {}

        if orchestrator:
            try:
                # Prepare input for AI
                orchestrator_input = {
                    "user_message": user_message,
                    "service_id": session.get("current_service"),
                    "user_data": session.get("user_data", {}),
                    "conversation_history": conversations_store.get(request.session_id, [])[-5:],
                    "session_id": request.session_id
                }

                # Process with AI safely
                ai_response = await orchestrator.process(orchestrator_input) or {}
                print("➡️ AI Response received by /api/chat:", ai_response)

                if not isinstance(ai_response, dict):
                    ai_response = {}

                response_message = ai_response.get("message", response_message)
                response_type = ai_response.get("type", response_type)
                response_metadata = ai_response.get("metadata") or {}
                if response_metadata.get("extracted_data"):
                    extracted = response_metadata["extracted_data"]
                    session["user_data"].update(extracted)  # CRITICAL!
                    print(f"💾 Updated session user_data: {session['user_data']}")

                # Safely handle extracted data
                extracted_data = response_metadata.get("extracted_data") or {}
                if isinstance(extracted_data, dict) and extracted_data:
                    session["user_data"].update(extracted_data)
                    print(f"📊 Extracted data: {extracted_data}")

                # Handle assessment completion
                if response_metadata.get("complete") and session.get("current_service"):
                    service_id = session["current_service"]
                    eligibility = assess_eligibility(service_id, session.get("user_data", {}))
                    service = HEALTHCARE_SERVICES.get(service_id, {})

                    if eligibility.get("eligible"):
                        positive_list = "\n".join([f"✓ {f}" for f in eligibility.get("positive_factors", [])])
                        response_message = f"""✅ Great news! You appear to be eligible for **{service.get('name', 'this service')}**!

**Eligibility Assessment:**
- **Score:** {eligibility.get('score', 0)}%
- **Status:** {eligibility.get('recommendation', 'N/A')}

**What we found:**
{positive_list}

**About this service:**
{service.get('description', '')}

**Next Steps:**
Would you like to proceed with enrollment? I can connect you with a specialist.

You can also explore other services!"""
                    else:
                        reasons_list = "\n".join([f"• {r}" for r in eligibility.get("reasons", [])])
                        response_message = f"""Thank you for providing that information.

Based on your responses, **{service.get('name', 'this service')}** may not be the best fit at this time.

**Score:** {eligibility.get('score', 0)}%

**Reasons:**
{reasons_list}

However, I can help you explore other services that might better match your needs!

Would you like to see other options?"""

                    response_type = "assessment_complete"
                    response_metadata["eligibility"] = eligibility
                    session["current_service"] = None  # Reset

            except Exception as ai_error:
                print(f"⚠️  AI Error: {ai_error}")
                response_message = "I'm having trouble with the AI system. Let me help you another way. Which service interests you?"
                response_type = "text"
                response_metadata = {}

        else:
            # No orchestrator fallback
            response_message = """Hello! I'm your HealthSmart Assistant. 

I can help you with:
🩺 Remote Patient Monitoring
💻 Telehealth / Virtual Care
🛡️ Insurance Enrollment
💊 Pharmacy Savings
🌟 Wellness Programs

Which service interests you?

(Note: AI features require Gemini API key configuration)"""
            response_type = "text"
            response_metadata = {}

        # Save assistant response
        save_message(request.session_id, "assistant", response_message, {"type": response_type})

        # Update session store
        sessions_store[request.session_id] = session

        # Return response
        return ChatResponse(
            message=response_message,
            type=response_type,
            session_id=request.session_id,
            timestamp=datetime.now().isoformat(),
            metadata=response_metadata
        )

    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"❌ ERROR in chat endpoint: {e}")

        # Safe fallback response
        return ChatResponse(
            message="I apologize, but I encountered a technical issue. Please try again.",
            type="error",
            session_id=getattr(request, "session_id", str(uuid.uuid4())),
            timestamp=datetime.now().isoformat(),
            metadata={"error": str(e)}
        )



@app.get("/api/session/{session_id}")
async def get_session(session_id: str):
    """Get session details"""
    if session_id not in sessions_store:
        raise HTTPException(status_code=404, detail="Session not found")
    
    return {
        "session": sessions_store[session_id],
        "conversation": conversations_store.get(session_id, []),
        "message_count": len(conversations_store.get(session_id, []))
    }

@app.get("/api/stats")
async def get_stats():
    """Get system statistics"""
    return {
        "total_sessions": len(sessions_store),
        "active_sessions": len([s for s in sessions_store.values() if s.get("current_service")]),
        "total_messages": sum(len(conv) for conv in conversations_store.values()),
        "services_available": len(HEALTHCARE_SERVICES),
        "timestamp": datetime.now().isoformat()
    }

# ==================== Startup Event ====================

@app.on_event("startup")
async def startup_event():
    """Run on application startup"""
    print("=" * 60)
    print("🏥 HealthApp Assistant API Starting...")
    print("=" * 60)
    print(f"✓ FastAPI version: {app.version}")
    
    gemini_key = os.getenv("GEMINI_API_KEY")
    if gemini_key and gemini_key != "your_gemini_api_key_here":
        print(f"✓ Gemini API Key: Configured ✓")
    else:
        print(f"⚠️  Gemini API Key: NOT CONFIGURED - Add to .env file")
    
    print(f"✓ Environment: {os.getenv('ENVIRONMENT', 'development')}")
    print(f"✓ CORS Origins: {os.getenv('CORS_ORIGINS', 'http://localhost:3000')}")
    print(f"✓ Documentation: http://localhost:8000/docs")
    print(f"✓ Orchestrator: {'Active' if orchestrator else 'Inactive'}")
    print("=" * 60)
    print("✅ Ready to receive requests from frontend!")
    print("=" * 60)

# ==================== Run Application ====================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )