#!/bin/sh
set -e
php artisan migrate --force
exec /start.sh
