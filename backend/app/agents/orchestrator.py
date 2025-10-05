from typing import Any, Dict, TypedDict

from langgraph.graph import END, StateGraph

from .assessment_agent import AssessmentAgent
from .emergency_agent import EmergencyAgent


class AgentState(TypedDict, total=False):
    user_message: str
    service_id: str
    user_data: Dict[str, Any]
    is_emergency: bool
    final_response: Dict[str, Any]


class AgentOrchestrator:
    def __init__(self):
        self.emergency = EmergencyAgent()
        self.assessment = AssessmentAgent()
        self.graph = self._build()

    def _build(self):
        wf = StateGraph(AgentState)
        wf.add_node("emergency", self._emergency_node)
        wf.add_node("assessment", self._assessment_node)
        wf.add_node("general", self._general_node)
        wf.set_entry_point("emergency")
        wf.add_conditional_edges(
            "emergency",
            self._route,
            {"emergency": END, "assessment": "assessment", "general": "general"},
        )
        wf.add_edge("assessment", END)
        wf.add_edge("general", END)
        return wf.compile()

    async def _emergency_node(self, state: Dict[str, Any]):
        print("🚨 Emergency check...")
        res = await self.emergency.process({"message": state.get("user_message", "")})
        state["is_emergency"] = res.get("is_emergency", False)
        if state["is_emergency"]:
            state["final_response"] = {
                "message": res.get("response"),
                "type": "emergency",
                "metadata": {"confidence": res.get("confidence", "high")},
            }
        print(f"Emergency node returning state with keys: {state.keys()}")
        return state

    async def _assessment_node(self, state: Dict[str, Any]):
        print(f"📋 Assessment for service: {state.get('service_id')}")
        try:
            res = await self.assessment.process({
                "service_id": state.get("service_id"),
                "user_message": state.get("user_message"),
                "user_data": state.get("user_data", {}),
            }) or {}

            state["final_response"] = {
                "message": res.get("question", "How can I help you?"),
                "type": "question" if not res.get("assessment_complete", False) else "assessment_complete",
                "metadata": {
                    "extracted_data": res.get("extracted_data") or {},
                    "complete": res.get("assessment_complete", False),
                },
            }

        except Exception as e:
            print(f"❌ Assessment error: {e}")
            state["final_response"] = {
                "message": "I encountered an issue. Could you rephrase that?",
                "type": "error",
                "metadata": {},
            }

        print(f"Assessment node returning state with keys: {state.keys()}")
        return state

    async def _general_node(self, state: Dict[str, Any]):
        print("💬 General response")
        state["final_response"] = {
            "message": """Hello! I can help you find the right healthcare service.

🩺 **Remote Patient Monitoring** - Track chronic conditions
💻 **Telehealth** - Virtual doctor visits
🛡️ **Insurance Enrollment** - Find coverage
💊 **Pharmacy Savings** - Reduce medication costs
🌟 **Wellness Programs** - Preventive care

Which service interests you?""",
            "type": "text",
            "metadata": {},
        }
        print(f"General node returning state with keys: {state.keys()}")
        return state

    def _route(self, state: AgentState) -> str:
        print(f"🔍 ROUTING DEBUG: {state.keys()}")
        if state.get("is_emergency"):
            return "emergency"

        msg = state.get("user_message", "").lower()
        greetings = ["hello", "hi", "hey", "good morning", "good evening"]
        if any(g in msg for g in greetings):
            return "general"

        # Auto detect service
        if not state.get("service_id"):
            detected_service = self._detect_service(msg)
            if detected_service:
                state["service_id"] = detected_service
                return "assessment"
            return "general"

        return "assessment"

    def _detect_service(self, message: str) -> str | None:
        keywords = {
            "rpm": ["remote", "monitoring", "device", "track", "chronic"],
            "telehealth": ["telehealth", "virtual", "doctor", "video"],
            "insurance": ["insurance", "coverage", "plan", "enroll"],
            "pharmacy": ["pharmacy", "medication", "prescription", "drug"],
            "wellness": ["wellness", "weight", "prevention", "fitness"],
            "emergency": ["chest pain", "shortness of breath", "injury", "911"]
        }
        msg = message.lower()
        for service, kws in keywords.items():
            if any(k in msg for k in kws):
                return service
        return None

    async def process(self, data: Dict[str, Any]) -> Dict[str, Any]:
        state: AgentState = {
            "user_message": data.get("user_message", ""),
            "service_id": data.get("service_id"),
            "user_data": data.get("user_data", {}),
            "is_emergency": False,
            "final_response": None,
        }

        try:
            result = await self.graph.ainvoke(state)
            final_response = result.get("final_response", {})

            if not final_response:
                return {"message": "I'm here to help! What can I assist you with?", "type": "text", "metadata": {}}
            
            # Ensure final_response dict has required fields
            final_response.setdefault("message", "How can I help you?")
            final_response.setdefault("type", "text")
            final_response.setdefault("metadata", {})

            return final_response

        except Exception as e:
            print(f"❌ Orchestrator error: {e}")
            import traceback
            traceback.print_exc()
            return {"message": "I encountered a technical issue. Please try again.", "type": "error", "metadata": {"error": str(e)}}
