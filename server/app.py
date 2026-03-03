"""
연세대학교 교환학생 후기 분석 시스템 - Flask Backend

- 시작 시 data/raw/report_raw.json 메모리 로드
- /api/search, /api/university/<name> 제공
- 추후 ChromaDB RAG 연동 시 이 모듈에서 데이터·라우트 확장
"""
import json
import os
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, request
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)
CORS(app)
app.config["DEBUG"] = os.getenv("FLASK_DEBUG", "0") == "1"

# 프로젝트 루트 기준 경로 (server/ 에서 실행 가정)
BASE_DIR = Path(__file__).resolve().parent.parent
RAW_PATH = BASE_DIR / "data" / "raw" / "report_raw.json"

# 메모리 로드 (시작 시 1회, 추후 RAG에서도 동일 데이터 참조 가능)
REPORTS = []


def load_reports():
    global REPORTS
    if not RAW_PATH.exists():
        REPORTS = []
        return
    with open(RAW_PATH, "r", encoding="utf-8") as f:
        REPORTS = json.load(f)
    if not isinstance(REPORTS, list):
        REPORTS = []


# 대학명 키워드 → 국가 (순서 중요, 먼저 매칭된 것 사용)
_UNIVERSITY_COUNTRY_KEYWORDS = [
    ("Yale-NUS", "싱가포르"),
    ("Waseda", "일본"),
    ("Tokyo", "일본"),
    ("Kyoto", "일본"),
    ("Leiden", "네덜란드"),
    ("Amsterdam", "네덜란드"),
    ("Geneva", "스위스"),
    ("Aalborg", "덴마크"),
    ("Aalto", "핀란드"),
    ("Edinburgh", "영국"),
    ("King's College", "영국"),
    ("London", "영국"),
    ("Sydney", "호주"),
    ("Melbourne", "호주"),
    ("Munich", "독일"),
    ("Berlin", "독일"),
    ("LMU", "독일"),
    ("Paris", "프랑스"),
    ("Sciences Po", "프랑스"),
    ("Peking", "중국"),
    ("Beijing", "중국"),
    ("British Columbia", "캐나다"),
    ("Barnard", "미국"),
    ("Columbia", "미국"),
    ("Dartmouth", "미국"),
    ("Wellesley", "미국"),
    ("Berkeley", "미국"),
    ("Stanford", "미국"),
    ("NYU", "미국"),
]


def _infer_country(uni_name):
    if not uni_name:
        return "기타"
    u = uni_name.strip()
    for keyword, country in _UNIVERSITY_COUNTRY_KEYWORDS:
        if keyword in u:
            return country
    return "기타"


def _get_dashboard():
    """REPORTS 기준으로 대시보드 집계 (연도, 국가, Top 대학, 최근 후기)."""
    from collections import defaultdict

    total = len(REPORTS)
    year_counts = defaultdict(int)
    country_counts = defaultdict(int)
    uni_counts = defaultdict(int)

    for r in REPORTS:
        if not isinstance(r, dict):
            continue
        # 연도: 파견종료일 기준
        end = (r.get("파견종료일") or r.get("파견시작일") or "")[:4]
        if end and end.isdigit():
            year_counts[end] += 1
        # 국가 추정
        uni_name = (r.get("대학명") or "").strip()
        country_counts[_infer_country(uni_name)] += 1
        if uni_name:
            uni_counts[uni_name] += 1

    yearly = [{"year": y, "count": c} for y, c in sorted(year_counts.items())]
    by_country = [{"name": k, "value": v} for k, v in sorted(country_counts.items(), key=lambda x: -x[1])]
    top_unis = [
        {"name": k, "count": v}
        for k, v in sorted(uni_counts.items(), key=lambda x: -x[1])[:10]
    ]

    # 최근 후기: 파견종료일 내림차순, 최대 5건
    with_dates = [(r, (r.get("파견종료일") or r.get("파견시작일") or "")) for r in REPORTS if isinstance(r, dict)]
    with_dates.sort(key=lambda x: x[1], reverse=True)
    recent = [r for r, _ in with_dates[:5]]

    return {
        "total": total,
        "numCountries": len(country_counts),
        "numUniversities": len(uni_counts),
        "yearly": yearly,
        "byCountry": by_country,
        "topUniversities": top_unis,
        "recent": recent,
    }


@app.before_request
def ensure_data_loaded():
    if not REPORTS and RAW_PATH.exists():
        load_reports()


@app.route("/health")
def health():
    return {"status": "ok", "service": "exchange-review-api"}


@app.route("/")
def index():
    return {"message": "연세대학교 교환학생 후기 분석 API"}


@app.route("/api/search", methods=["GET"])
def search():
    """쿼리 파라미터 q로 '대학명' 또는 '제목'에 키워드가 포함된 항목 필터링."""
    q = (request.args.get("q") or "").strip()
    if not q:
        return {"results": [], "count": 0}

    q_lower = q.lower()
    out = []
    for r in REPORTS:
        if not isinstance(r, dict):
            continue
        name = (r.get("대학명") or "")
        title = (r.get("제목") or "")
        if q_lower in name.lower() or q_lower in title.lower():
            out.append(r)
    return {"results": out, "count": len(out)}


@app.route("/api/dashboard", methods=["GET"])
def dashboard():
    """대시보드용 집계: total, yearly, byCountry, topUniversities, recent."""
    return _get_dashboard()


@app.route("/api/university/<path:name>", methods=["GET"])
def university(name):
    """특정 대학명에 해당하는 전체 보고서 JSON 반환."""
    name = name.strip()
    if not name:
        return {"reports": [], "count": 0}

    # 대학명에 name이 포함된 항목 (공백 정규화 후 비교)
    out = []
    for r in REPORTS:
        if not isinstance(r, dict):
            continue
        uni = (r.get("대학명") or "").strip()
        if name in uni:
            out.append(r)
    return {"reports": out, "count": len(out)}


if __name__ == "__main__":
    load_reports()
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 5001))
    app.run(host=host, port=port)
