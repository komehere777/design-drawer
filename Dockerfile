# 1단계: 정적 파일 빌드
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_URL
ARG SITE_BASE=/
ENV SITE_URL=$SITE_URL SITE_BASE=$SITE_BASE ASTRO_TELEMETRY_DISABLED=1
RUN npm run build

# 2단계: nginx로 dist/만 서비스
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
# 원본 파일 권한이 소유자 전용(600)이어도 nginx가 읽을 수 있게 맞춘다.
RUN chmod -R a+rX /usr/share/nginx/html
