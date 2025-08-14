# Cloudflare Rules (expressions)

## Allow verified bots
Expression: cf.client.bot
Action: Allow

## Rate limit .asp for non-verified bots/users
Match: (http.request.uri.path contains ".asp") and not cf.client.bot
Threshold: 60 req / 10s / IP
Action: Managed Challenge (or Block)

## Optional: Challenge AI crawlers by UA
Expression: lower(http.user_agent) contains "gptbot" OR ... (expand list)
Action: Managed Challenge
