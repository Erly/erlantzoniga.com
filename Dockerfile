FROM nginx:1.31.8-alpine-slim

RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css script.js favicon.svg /usr/share/nginx/html/

EXPOSE 80
