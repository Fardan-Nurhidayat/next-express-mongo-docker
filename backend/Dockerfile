FROM node:22-alpine

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./

RUN npm install -g pnpm
RUN pnpm install

COPY . . 

EXPOSE 5000
CMD ["pnpm", "run", "dev"]


