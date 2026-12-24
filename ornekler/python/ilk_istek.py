# pip install openai
import os

from openai import OpenAI

client = OpenAI(base_url="https://api.wold.cloud/v1", api_key=os.environ["WOLD_API_KEY"])

answer = client.chat.completions.create(
    model="glm-5.3-flash",
    messages=[{"role": "user", "content": "Selam! Kendini bir cümleyle tanıt."}],
)
print(answer.choices[0].message.content)
