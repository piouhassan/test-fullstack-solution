FROM node:18-alpine

WORKDIR /living

COPY package*.json ./

RUN npm install

COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_FORCE_SWC_BINARY=true

EXPOSE 3000

CMD ["npm", "run", "dev"]
