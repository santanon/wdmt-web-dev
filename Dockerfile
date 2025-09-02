FROM AWS_ACCOUNT.dkr.ecr.ap-southeast-1.amazonaws.com/node18-alpine:latest as BUILDER_IMAGE

WORKDIR /app/react-app

COPY package.json .

RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

FROM AWS_ACCOUNT.dkr.ecr.ap-southeast-1.amazonaws.com/node18-alpine:latest as PRODUCTION_IMAGE
WORKDIR /app/react-app

COPY --from=BUILDER_IMAGE /app/react-app/dist/ /app/react-app/dist/
EXPOSE 3000

COPY package.json .
COPY vite.config.ts .

RUN npm install typescript --legacy-peer-deps

EXPOSE 3000
CMD ["npm", "run", "preview"]