FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY tsconfig.json ./
COPY services/user-service ./services/user-service

EXPOSE 5002

CMD ["npm", "run", "start:user"]
