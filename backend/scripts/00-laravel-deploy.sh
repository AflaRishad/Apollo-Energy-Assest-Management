#!/bin/sh
set -e

cd /var/www/html
/usr/local/bin/php artisan config:cache
/usr/local/bin/php artisan route:cache
/usr/local/bin/php artisan migrate --force
