FROM tangramor/nginx-php8-fpm:php8.4.1_node23.3.0
COPY . .
ENV APP_ENV=production
ENV APP_DEBUG=false
ENV LOG_CHANNEL=stderr
ENV COMPOSER_ALLOW_SUPERUSER=1
ENV WEBROOT=/var/www/html/public
ENV SESSION_DRIVER=file
ENV CACHE_STORE=file
ENV DB_CONNECTION=pgsql
ENV RUN_SCRIPTS=0
RUN composer install --no-dev --optimize-autoloader --working-dir=/var/www/html
RUN mkdir -p storage/framework/sessions storage/framework/views storage/framework/cache storage/framework/testing storage/logs bootstrap/cache && chmod -R a+w storage bootstrap/cache
CMD ["/bin/sh", "/var/www/html/start-container.sh"]
