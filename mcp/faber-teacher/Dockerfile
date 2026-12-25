FROM node:22-slim
WORKDIR /app

COPY package.json tsconfig.json ./
COPY shared ./shared
COPY scripts ./scripts
COPY src ./src
RUN npm install && npm run build

ENV PORT=3461
ENV FABER_TEACHER_MODE=http
EXPOSE 3461
CMD ["node", "dist/index.js", "--mode=http"]
