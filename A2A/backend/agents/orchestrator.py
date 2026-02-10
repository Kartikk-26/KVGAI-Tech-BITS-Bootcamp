from typing import AsyncGenerator, Dict, Any
from .general_agent import GeneralAgent
from .secret_agent import SecretAgent


class AgentOrchestrator:
    """Manages communication between agents and emits events for the frontend"""

    def __init__(self):
        self.general_agent = GeneralAgent()
        self.secret_agent = SecretAgent()

    async def process_query(self, user_message: str) -> AsyncGenerator[Dict[str, Any], None]:
        """
        Process a user query and yield events for each step of the conversation.
        This allows the frontend to display and vocalize each agent's response.
        """

        # Event: User message received
        yield {
            "type": "user_message",
            "agent": "user",
            "text": user_message
        }

        # Check if we need secret information
        if self.general_agent.needs_secret_agent(user_message):
            # Event: General agent is processing
            yield {
                "type": "agent_thinking",
                "agent": "general",
                "text": "Processing your request..."
            }

            # Event: General agent hands off to secret agent
            handoff_message = await self.general_agent.generate_handoff_message()
            yield {
                "type": "agent_response",
                "agent": "general",
                "text": handoff_message
            }

            # Event: Consulting secret agent
            yield {
                "type": "agent_consulting",
                "from_agent": "general",
                "to_agent": "secret",
                "text": f"Requesting intel on: {user_message}"
            }

            # Event: Secret agent processing
            yield {
                "type": "agent_thinking",
                "agent": "secret",
                "text": "Accessing classified database..."
            }

            # Get secret information
            secret_response = await self.secret_agent.process_message(user_message)

            # Event: Secret agent responds
            yield {
                "type": "agent_response",
                "agent": "secret",
                "text": secret_response
            }

            # Event: General agent finalizes
            yield {
                "type": "agent_thinking",
                "agent": "general",
                "text": "Compiling intel..."
            }

            # General agent provides final response
            final_response = await self.general_agent.generate_final_response(
                secret_response, user_message
            )

            yield {
                "type": "agent_response",
                "agent": "general",
                "text": final_response
            }

        else:
            # No secret needed, general agent handles directly
            yield {
                "type": "agent_thinking",
                "agent": "general",
                "text": "Processing..."
            }

            response = await self.general_agent.process_message(user_message)

            yield {
                "type": "agent_response",
                "agent": "general",
                "text": response
            }

        # Event: Conversation complete
        yield {
            "type": "conversation_end",
            "text": "Query processed"
        }

    def reset_conversation(self):
        """Reset both agents' conversation history"""
        self.general_agent.clear_history()
        self.secret_agent.clear_history()
