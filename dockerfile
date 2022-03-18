# pull official base image
FROM node:15.13-alpine

# set working directory
WORKDIR /Unicard


ENV PATH /Unicard/node_modules/.bin:$PATH
COPY package.json ./
COPY package-lock.json ./
RUN npm ci --silent
RUN npm install react-scripts@3.4.1 -g --silent
COPY . ./
RUN npm run build

CMD ["npm", "start"]
