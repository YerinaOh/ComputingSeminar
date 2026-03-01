"""
연세대학교 교환학생 후기 분석 시스템 - Flask Backend
"""
import os
from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)
CORS(app)

# 설정
app.config["DEBUG"] = os.getenv("FLASK_DEBUG", "0") == "1"


@app.route("/health")
def health():
    return {"status": "ok", "service": "exchange-review-api"}


@app.route("/")
def index():
    return {"message": "연세대학교 교환학생 후기 분석 API"}


if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 5001))
    app.run(host=host, port=port)
