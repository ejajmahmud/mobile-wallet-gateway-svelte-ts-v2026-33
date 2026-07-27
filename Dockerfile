# Enterprise Docker Container for mobile-wallet-gateway-svelte-ts-v2026-33
FROM alpine:3.19
RUN apk add --no-cache bash curl ca-certificates
WORKDIR /app
COPY . /app
EXPOSE 8080
CMD ["echo", "Container active for mobile-wallet-gateway-svelte-ts-v2026-33 (TypeScript / SvelteKit App)"]
