# pull official base image
FROM node:15.13-alpine as builder

# set working directory
WORKDIR /TOPUPBOXADMIN

ENV PATH  /TOPUPBOXADMIN/node_modules/.bin:$PATH
COPY package.json ./
COPY package-lock.json ./
RUN npm ci --silent
RUN npm install react-scripts@5.0.0 -g --silent
COPY . ./
## Build Command
RUN npm run build

FROM nginx:1.14.2
WORKDIR /usr/share/nginx/html
RUN rm -rf ./*
COPY --from=builder /TOPUPBOXADMIN/build /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/nginx.conf
ENTRYPOINT ["nginx", "-g", "daemon off;"]
