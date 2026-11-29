import os

SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = False
ALLOWED_HOSTS = ["example.test"]
ADMINS = [("Owner", "owner@example.test")]
INSTALLED_APPS = ["django.contrib.staticfiles", "blog"]
ROOT_URLCONF = "mysite.urls"
DATABASES = {"default": {"ENGINE": "django.db.backends.postgresql", "NAME": os.environ.get("DB_NAME", "blog")}}
