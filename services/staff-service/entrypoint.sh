#!/bin/sh
set -e

python manage.py makemigrations app --noinput
until python manage.py migrate --noinput; do
	echo "Database is unavailable - retrying in 3 seconds"
	sleep 3
done
python manage.py seed_data
exec gunicorn core.wsgi:application --bind 0.0.0.0:8000
