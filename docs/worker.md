# Worker (JWT-aware Anonymous Cache)

- Reads `credentials` cookie (JWT-like).
- Verifies signature & `exp` at edge (HS256 or RS256).
- If valid → treat as logged-in → bypass cache.
- If missing/invalid → treat as anonymous → cache at edge.
- Deletes `Cookie` header on anonymous origin fetches to enable shared cache.
- Normalizes query string to avoid cache fragmentation.
