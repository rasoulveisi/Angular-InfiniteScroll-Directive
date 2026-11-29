FROM node:24-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci

WORKDIR /app
COPY . .
RUN node_modules/.bin/ng build -c production
