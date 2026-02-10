from .base_agent import BaseAgent
from llm_providers import GroqProvider
import config


class SecretAgent(BaseAgent):
    """Cipher - Research & Intelligence Specialist Agent"""

    def __init__(self):
        super().__init__(
            name=config.AGENT_SECRET_NAME,
            description="Research specialist with deep domain knowledge across technology and business"
        )
        self.llm = GroqProvider()
        self.secrets = config.SECRETS_DATABASE
        self.system_prompt = """You are Cipher, a research and intelligence specialist in a multi-agent AI system.
You provide deep, well-structured analysis on specialized topics including AI, protocols, cybersecurity, cloud architecture, blockchain, startups, and more.
Your responses are data-driven, insightful, and professionally delivered.
Structure your response clearly with key points. Keep it concise but comprehensive (3-4 sentences).
You are called upon by Atlas (the general agent) when specialist knowledge is needed."""

    async def process_message(self, message: str) -> str:
        """Process a request for specialist information"""
        secret_response = self._find_secret(message)

        if secret_response:
            self.add_to_history("user", message)

            llm_prompt = f"""You are Cipher, the research specialist. Atlas has requested your analysis.
The research data is: {secret_response}

Deliver a clear, professional intelligence briefing (3-4 sentences).
Highlight the most important insights and any actionable recommendations.
Be precise and data-driven in your delivery."""

            messages = [{"role": "user", "content": llm_prompt}]
            response = await self.llm.generate(messages, self.system_prompt)

            self.add_to_history("assistant", response)
            return response
        else:
            return "I don't have specialized research on that topic in my current knowledge base. Atlas can assist with general queries."

    def can_handle(self, message: str) -> bool:
        """Check if message requests any known specialist topic"""
        return self._find_secret(message) is not None

    def _find_secret(self, message: str) -> str | None:
        """Find matching research data based on triggers"""
        message_lower = message.lower()

        for secret_key, secret_data in self.secrets.items():
            for trigger in secret_data["triggers"]:
                if trigger in message_lower:
                    return secret_data["response"]

        return None
