curl https://api.wold.cloud/v1/chat/completions \
  -H "Authorization: Bearer $WOLD_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "glm-5.3-flash", "messages": [{"role": "user", "content": "Selam!"}]}'
