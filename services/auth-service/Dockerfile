FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY tsconfig.json ./
COPY services/auth-service ./services/auth-service

EXPOSE 5001

CMD ["npm", "run", "start:auth"]
