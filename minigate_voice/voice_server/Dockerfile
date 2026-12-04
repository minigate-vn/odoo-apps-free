# Speech server for «Voice Input & Read Aloud» — CPU image (works on any x86-64 server, no graphics card needed).
FROM python:3.12-slim
RUN apt-get update && apt-get install -y --no-install-recommends libsndfile1 espeak-ng && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY voice_server.py .
ENV HF_HOME=/models PORT=9300 STT_DEVICE=cpu
RUN mkdir -p /models && chown 1000:1000 /models
USER 1000:1000
EXPOSE 9300
VOLUME ["/models"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=600s CMD python -c "import urllib.request,json,sys; sys.exit(0 if json.load(urllib.request.urlopen('http://localhost:9300/health'))['ready'] else 1)"
CMD ["python", "-u", "voice_server.py"]
