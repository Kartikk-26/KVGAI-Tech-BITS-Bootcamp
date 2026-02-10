from .base_agent import BaseAgent
from llm_providers import GroqProvider
import config


class GeneralAgent(BaseAgent):
    """Atlas - General purpose agent and primary point of contact"""

    def __init__(self):
        super().__init__(
            name=config.AGENT_GENERAL_NAME,
            description="General purpose AI assistant and primary coordinator"
        )
        self.llm = GroqProvider()
        self.secret_triggers = self._build_trigger_list()
        self.system_prompt = """You are Atlas, a professional AI assistant and the primary point of contact in a multi-agent system.
You are knowledgeable, articulate, and helpful. You speak in a clear, professional tone.
When a user asks about specialized topics (AI, protocols, security, cloud, etc.), you delegate to your specialist colleague Cipher for in-depth research.
Keep responses concise (2-3 sentences), professional, and insightful.
You coordinate the conversation flow and synthesize information from specialist agents when needed."""

    def _build_trigger_list(self) -> list:
        """Build list of all secret triggers"""
        triggers = []
        for secret_data in config.SECRETS_DATABASE.values():
            triggers.extend(secret_data["triggers"])
        return triggers

    async def process_message(self, message: str) -> str:
        """Process user message"""
        self.add_to_history("user", message)

        messages = [{"role": "user", "content": message}]
        response = await self.llm.generate(messages, self.system_prompt)

        self.add_to_history("assistant", response)
        return response

    def needs_secret_agent(self, message: str) -> bool:
        """Check if message requires specialist research"""
        message_lower = message.lower()
        return any(trigger in message_lower for trigger in self.secret_triggers)

    def can_handle(self, message: str) -> bool:
        """General agent can handle all messages"""
        return True

    async def generate_handoff_message(self) -> str:
        """Generate a message when handing off to Specialist Agent"""
        handoff_messages = [
            "That's a great question. Let me consult with Cipher, our research specialist, for the latest intelligence on this topic.",
            "I want to make sure you get the most accurate information. Let me connect with Cipher, who specializes in deep research.",
            "This requires specialized knowledge. I'm bringing in Cipher, our intelligence analyst, to provide detailed insights.",
            "Excellent question. Let me loop in Cipher for an in-depth analysis on this.",
            "I'll get our research specialist Cipher on this right away for the most comprehensive answer."
        ]
        import random
        return random.choice(handoff_messages)

    async def generate_final_response(self, secret_info: str, original_query: str) -> str:
        """Generate final response after receiving specialist info"""
        prompt = f"""You are Atlas. Your specialist colleague Cipher just provided research on: {original_query}
The research findings are: {secret_info}

Provide a brief professional summary (2-3 sentences) that synthesizes the key takeaways.
Acknowledge Cipher's contribution naturally. Add any relevant strategic insight or recommendation."""

        messages = [{"role": "user", "content": prompt}]
        response = await self.llm.generate(messages, self.system_prompt)
        return response
