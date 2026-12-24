# pip install openai
import os

from openai import OpenAI

client = OpenAI(base_url="https://api.wold.cloud/v1", api_key=os.environ["WOLD_API_KEY"])

stream = client.chat.completions.create(
    model="glm-5.3-flash",
    messages=[{"role": "user", "content": "Kısa bir masal anlat."}],
    stream=True,
)
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
print()
