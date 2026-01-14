FROM docker.io/denoland/deno:2.1.4

WORKDIR /app

# Copy application source
COPY server.ts ./
COPY public/ ./public/
COPY profiles/ ./profiles/
COPY ontology/ ./ontology/

# Cache dependencies
RUN deno cache server.ts

# Create non-root user for security
USER deno

# Expose the default Deno serve port
EXPOSE 8000

# Run the server
CMD ["serve", "--allow-net", "--allow-read", "server.ts"]
