const response = await fetch("https://api.wold.cloud/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.WOLD_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "glm-5.3-flash",
    messages: [{ role: "user", content: "Selam! Kendini bir cümleyle tanıt." }],
  }),
});
const answer = await response.json();
if (!response.ok) throw new Error(answer.error.message);

console.log(answer.choices[0].message.content);
