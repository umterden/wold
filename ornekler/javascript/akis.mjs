const response = await fetch("https://api.wold.cloud/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.WOLD_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "glm-5.3-flash",
    messages: [{ role: "user", content: "Kısa bir masal anlat." }],
    stream: true,
  }),
});
if (!response.ok) throw new Error((await response.json()).error.message);

// Yanıt "data: {...}" satırlarıyla gelir, bir satır iki parçaya bölünebilir.
const decoder = new TextDecoder();
let rest = "";
for await (const bytes of response.body) {
  rest += decoder.decode(bytes, { stream: true });
  const lines = rest.split("\n");
  rest = lines.pop();
  for (const line of lines) {
    if (!line.startsWith("data: ") || line.trim() === "data: [DONE]") continue;
    const chunk = JSON.parse(line.slice(6));
    if (chunk.error) throw new Error(chunk.error.message);
    process.stdout.write(chunk.choices?.[0]?.delta?.content ?? "");
  }
}
console.log();
