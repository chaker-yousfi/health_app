import json
from typing import Any, Dict
from .base_agent import BaseAgent


class AssessmentAgent(BaseAgent):
    def __init__(self):
        super().__init__(model_name="gemini-2.0-flash-exp")
    
    def get_system_prompt(self):
        return """You are a Healthcare Assessment AI Assistant.

Your role:
1. Extract information from user responses
2. Ask the NEXT most important question (only ONE)
3. Be professional and empathetic

CRITICAL RULES:
- Extract ANY information from the user's message (age, conditions, yes/no answers)
- Ask only ONE question at a time
- When all required info is collected, set assessment_complete to true

Response format (JSON ONLY):
{
  "question": "Your next question here (or empty string if complete)",
  "extracted_data": {"field": "value"},
  "assessment_complete": false
}"""
    
    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        service_id = input_data.get("service_id")
        user_message = input_data.get("user_message", "")
        user_data = input_data.get("user_data", {})

        print(f"📝 AssessmentAgent processing service='{service_id}' message='{user_message}'")

        # If no service, just return empty assessment
        if not service_id:
            return {"question": "Could you tell me which healthcare service you are interested in?", 
                    "extracted_data": {}, "assessment_complete": False}

        context = self._build_context(service_id, user_data, user_message)
        try:
            messages = [
                self._create_system_message(self.get_system_prompt()),
                self._create_human_message(context)
            ]
            response = await self.llm.ainvoke(messages)
            result = self._parse_response(response.content, user_message, user_data)
            return result

        except Exception as e:
            print(f"⚠️ Assessment AI error: {e}")
            return self._fallback_assessment(service_id, user_data, user_message)

    def _build_context(self, service_id: str, user_data: Dict, user_message: str) -> str:
        requirements = self._get_requirements(service_id)
        context = f"""SERVICE: {service_id}

REQUIREMENTS TO COLLECT:
{requirements}

ALREADY COLLECTED:
{json.dumps(user_data, indent=2)}

USER'S LATEST MESSAGE: "{user_message}"

YOUR TASK:
1. Extract ANY relevant information from the user's message
2. Update extracted_data with what you found
3. Determine what info is still missing
4. Ask the NEXT most important question (only ONE)
5. If all info collected, set assessment_complete to true

Respond in JSON format."""
        return context

    def _get_requirements(self, service_id: str) -> str:
        requirements = {
            "rpm": "- Age (18+)\n- Chronic conditions\n- Insurance status\n- Device access\n- Internet",
            "telehealth": "- State of residence\n- Device with camera\n- Internet connectivity",
            "insurance": "- Current insurance status\n- State\n- Household income\n- Household size",
            "pharmacy": "- Takes medications (yes/no)\n- Medication costs burden",
            "wellness": "- Age (18+)\n- Wellness goals\n- Health concerns"
        }
        return requirements.get(service_id, "General health information")

    def _parse_response(self, ai_content: str, user_message: str, existing_data: Dict) -> Dict:
        import re
        try:
            clean_text = ai_content.strip()
            clean_text = re.sub(r"^```json", "", clean_text, flags=re.MULTILINE)
            clean_text = re.sub(r"```$", "", clean_text, flags=re.MULTILINE).strip()
            result = json.loads(clean_text)

            result.setdefault("question", "")
            result.setdefault("extracted_data", {})
            result.setdefault("assessment_complete", False)

            if not result["extracted_data"]:
                result["extracted_data"] = self._manual_extract(user_message, existing_data)

            return result

        except Exception as e:
            print(f"⚠️ AI response invalid, using fallback: {e}")
            return {
                "question": ai_content[:500] if ai_content else "Could you rephrase that?",
                "extracted_data": self._manual_extract(user_message, existing_data),
                "assessment_complete": False
            }

    def _fallback_assessment(self, service_id: str, user_data: Dict, user_message: str) -> Dict:
        print("⚠️ Using fallback assessment")
        extracted = self._manual_extract(user_message, user_data)
        # Default question for simplicity
        return {
            "question": f"Please provide more details for {service_id}.",
            "extracted_data": extracted,
            "assessment_complete": False
        }

    def _manual_extract(self, user_message: str, existing_data: dict) -> dict:
        msg = user_message.lower()
        data = existing_data.copy()

        if "blood pressure" in msg or "glucose" in msg:
            data["chronic_conditions"] = ["hypertension"]
            data["device_access"] = True
        if "video" in msg or "online doctor" in msg:
            data["device_access"] = True
            data["internet_access"] = True
        if "insurance" in msg or "coverage" in msg:
            data["insurance_status"] = False
        if "medication" in msg or "prescription" in msg:
            data["takes_medications"] = True
            data["medication_costs"] = True
        if "weight" in msg or "fitness" in msg or "wellness" in msg:
            data["wellness_goals"] = ["weight management"]
        if "emergency" in msg or "urgent" in msg:
            data["is_emergency"] = True

        return data
