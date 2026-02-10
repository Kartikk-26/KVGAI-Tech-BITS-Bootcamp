from abc import ABC, abstractmethod
from typing import Dict, Any


class BaseAgent(ABC):
    """Abstract base class for all agents"""

    def __init__(self, name: str, description: str):
        self.name = name
        self.description = description
        self.conversation_history = []

    @abstractmethod
    async def process_message(self, message: str) -> str:
        """Process an incoming message and return a response"""
        pass

    @abstractmethod
    def can_handle(self, message: str) -> bool:
        """Check if this agent can handle the given message"""
        pass

    def get_identity(self) -> Dict[str, Any]:
        """Return agent identity information"""
        return {
            "name": self.name,
            "description": self.description
        }

    def add_to_history(self, role: str, content: str):
        """Add a message to conversation history"""
        self.conversation_history.append({
            "role": role,
            "content": content
        })

    def clear_history(self):
        """Clear conversation history"""
        self.conversation_history = []
