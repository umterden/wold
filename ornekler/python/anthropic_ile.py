# pip install anthropic
import os

from anthropic import Anthropic

client = Anthropic(base_url="https://api.wold.cloud", api_key=os.environ["WOLD_API_KEY"])

answer = client.messages.create(
    model="glm-5.3-flash",
    max_tokens=1000,
    messages=[{"role": "user", "content": "Selam! Kendini bir cümleyle tanıt."}],
)
print("".join(block.text for block in answer.content if block.type == "text"))
