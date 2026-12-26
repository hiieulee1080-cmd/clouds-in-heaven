FROM node:22-bookworm-slim

WORKDIR /app

# The full source bundle is uploaded beside this Dockerfile.
COPY CLOUDS-IN-HEAVEN-RAILWAY-DEPLOY.zip /tmp/clouds-source.zip
COPY cms-patch/ /tmp/cms-patch/

RUN apt-get update \
  && apt-get install -y --no-install-recommends unzip \
  && unzip -q /tmp/clouds-source.zip -d /tmp/clouds-source \
  && cp -a /tmp/clouds-source/clouds-in-heaven-site/. /app/ \
  && cp -a /tmp/cms-patch/. /app/ \
  && rm -rf /tmp/clouds-source /tmp/cms-patch /tmp/clouds-source.zip /var/lib/apt/lists/*

RUN npm ci --no-audit --no-fund
RUN npm run build

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE 3000

CMD ["npm", "run", "start", "--", "--hostname", "0.0.0.0"]
