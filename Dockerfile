# Multi-stage build for Loren Event
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci || npm install

# Copy source and build frontend
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

# Install production dependencies only
COPY package*.json ./
RUN npm install --only=production

# Copy built frontend and server code
COPY --from=builder /app/dist ./dist
COPY server ./server

EXPOSE 5000

CMD ["npm", "start"]
