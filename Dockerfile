FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
RUN npx playwright install chrome

COPY . .

RUN mkdir -p reports

CMD ["npm", "test"]
