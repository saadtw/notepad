# ------ builder stage for frontend ------
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

# copy only package files for faster installs (adjust filenames if needed)
COPY client/package*.json ./
RUN npm ci

# copy frontend source and build
COPY client/ ./
RUN npm run build

# ------ final stage: backend + static frontend ------
FROM node:20-alpine AS runtime
WORKDIR /app

# install backend deps
COPY server/package*.json ./server/
RUN cd server && npm ci --production

# copy backend source
COPY server/ ./server/

# copy frontend build from builder into server folder (so server serves it)
COPY --from=frontend-builder /app/frontend/dist ./server/client-build

# expose port
EXPOSE 5001

# set workdir to server and start server
WORKDIR /app/server
CMD ["node", "src/server.js"]
