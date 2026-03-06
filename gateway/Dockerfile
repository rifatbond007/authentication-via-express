FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY tsconfig.json ./
COPY gateway ./gateway

EXPOSE 5000

CMD ["npm", "run", "start:gateway"]
