FROM node:22-bookworm-slim
WORKDIR /app
RUN mkdir /data && chown node:node /data
COPY --chown=node:node server.js ./server.js
USER node
CMD ["node", "server.js"]
