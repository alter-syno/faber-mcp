FROM node:22-slim
WORKDIR /app

COPY icons ./icons
COPY skills ./skills
COPY server/package.json server/tsconfig.json ./server/
WORKDIR /app/server
RUN npm install
COPY server/src ./src
COPY server/icons ./icons
COPY server/downloads ./downloads
RUN npm run build

ENV PORT=3456
ENV FABER_SKILLS_DIR=/app/skills
EXPOSE 3456
CMD ["node", "dist/index.js"]
