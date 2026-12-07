# STAGE 1: install deps 
FROM node:26-alpine AS deps 
WORKDIR /app 
COPY package.json pnpm-lock.yaml
RUN pnpm ci 

# STAGE 2: build 
FROM node:26-alpine AS build 
WORKDIR /app 
# copy deps from last stage 
COPY --from=deps /app/node_modules ./node_modules
COPY . . 
# compile TS 
RUN pnpm build 
# prune dev deps after build 
RUN pnpm prune --omit=dev 

# Stage 3: Production image 
FROM node:26-alpine AS production 
WORKDIR /app 
# create non root user 
RUN addgroup -S appgroup && adduser -S appuser -G appgroup 
# copy only what is needed for production 
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./  
# switch to non-root user
USER appuser 
EXPOSE 3000 
#start nest js app 
CMD ["node", "dist/main.js"]