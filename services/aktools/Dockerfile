FROM python:3.13-slim-bullseye

ENV PIP_NO_CACHE_DIR=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

RUN pip install --upgrade pip \
    && pip install akshare fastapi uvicorn gunicorn aktools

WORKDIR /usr/local/lib/python3.13/site-packages/aktools

EXPOSE 8080

CMD ["gunicorn", "--bind", "0.0.0.0:8080", "main:app", "-k", "uvicorn.workers.UvicornWorker"]
