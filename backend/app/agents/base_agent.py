# backend/app/agents/base_agent.py
"""
Base Agent Class
Foundation for all AI agents in the system
"""

import os
from abc import ABC, abstractmethod
from typing import Any, Dict, Optional

from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from langchain_google_genai import ChatGoogleGenerativeAI


class BaseAgent(ABC):
    """Base class for all agents"""
    
    def __init__(self, model_name: str = "gemini-2.0-flash-exp"):
        """
        Initialize base agent
        
        Args:
            model_name: Gemini model to use
        """
        self.model_name = model_name
        self.llm = self._initialize_llm()
        
    def _initialize_llm(self) -> ChatGoogleGenerativeAI:
        """Initialize the Gemini LLM"""
        api_key = os.getenv("GEMINI_API_KEY")
        
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in environment variables")
        
        return ChatGoogleGenerativeAI(
            model=self.model_name,
            google_api_key=api_key,
            temperature=0.3,  # Lower temperature for more consistent responses
            max_tokens=2048,
            convert_system_message_to_human=True,
        )
    
    def _create_system_message(self, content: str) -> SystemMessage:
        """Create a system message"""
        return SystemMessage(content=content)
    
    def _create_human_message(self, content: str) -> HumanMessage:
        """Create a human message"""
        return HumanMessage(content=content)
    
    def _create_ai_message(self, content: str) -> AIMessage:
        """Create an AI message"""
        return AIMessage(content=content)
    
    @abstractmethod
    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Process input and return response
        
        Args:
            input_data: Input data for the agent
            
        Returns:
            Dict containing agent response
        """
        pass
    
    @abstractmethod
    def get_system_prompt(self) -> str:
        """
        Get the system prompt for this agent
        
        Returns:
            System prompt string
        """
        pass