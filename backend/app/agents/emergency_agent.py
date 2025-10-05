from typing import Any, Dict

from .base_agent import BaseAgent


class EmergencyAgent(BaseAgent):
    def __init__(self):
        super().__init__()
        self.keywords = ["chest pain", "heart attack", "can't breathe", "stroke", 
                         "seizure", "unconscious", "severe bleeding", "overdose", 
                         "suicide", "severe pain", "anaphylaxis"]
    
    def get_system_prompt(self): 
        return "Detect medical EMERGENCY. Respond JSON: {\"emergency\": true/false}"
    
    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        msg = input_data.get("message", "").lower()
        if any(k in msg for k in self.keywords):
            return {"is_emergency": True, "confidence": "high", "response": self._get_response()}
        return {"is_emergency": False, "confidence": "high", "response": None}
    
    def _get_response(self):
        return """🚨 EMERGENCY ALERT 🚨

This may be a MEDICAL EMERGENCY.

**CALL 911 IMMEDIATELY**

Do NOT wait. Go to the nearest ER.

If NOT an emergency, let me know."""