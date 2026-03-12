FROM node:18-alpine

WORKDIR /app

RUN apk add --no-cache python3 make g++ bash

COPY service/package*.json ./

RUN npm install

COPY service/ .

RUN mkdir -p /app/data

EXPOSE 3000

CMD ["node", "app.js"]