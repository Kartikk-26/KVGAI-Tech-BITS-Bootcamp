from groq import Groq
from typing import List, Dict
import config


class GroqProvider:
    """Groq LLM provider using Llama 3.3 70B (free tier)"""

    def __init__(self):
        self.client = Groq(api_key=config.GROQ_API_KEY)
        self.model = config.GROQ_MODEL

    async def generate(self, messages: List[Dict], system_prompt: str) -> str:
        """Generate a response using Groq's API"""
        try:
            full_messages = [
                {"role": "system", "content": system_prompt}
            ] + messages

            response = self.client.chat.completions.create(
                model=self.model,
                messages=full_messages,
                temperature=0.7,
                max_tokens=300
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"Groq API error: {e}")
            return "I'm having trouble processing that request right now."

    def generate_sync(self, messages: List[Dict], system_prompt: str) -> str:
        """Synchronous version of generate"""
        try:
            full_messages = [
                {"role": "system", "content": system_prompt}
            ] + messages

            response = self.client.chat.completions.create(
                model=self.model,
                messages=full_messages,
                temperature=0.7,
                max_tokens=300
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"Groq API error: {e}")
            return "I'm having trouble processing that request right now."
