#!/bin/sh
set -eu

cd /var/www/html
/bin/sh /var/www/html/scripts/00-laravel-deploy.sh

exec /start.sh
