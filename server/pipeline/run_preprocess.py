"""
Raw 데이터 로드 → Pandas/NumPy로 정제·전처리 → data/preprocessed/ 저장

실행 예: 프로젝트 루트에서
  python -m server.pipeline.run_preprocess
또는 server 폴더에서
  python -m pipeline.run_preprocess
"""
import os
import numpy as np
import pandas as pd

# 프로젝트 루트 기준 경로 (이 파일이 server/pipeline/ 안에 있음)
BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RAW_DIR = os.path.join(BASE, "data", "raw")
PREPROCESSED_DIR = os.path.join(BASE, "data", "preprocessed")


def load_raw(extension: str = "csv") -> pd.DataFrame:
    """data/raw/ 에서 지정 확장자 파일 로드. 여러 파일이 있으면 합침."""
    os.makedirs(RAW_DIR, exist_ok=True)
    files = [f for f in os.listdir(RAW_DIR) if f.endswith(f".{extension}")]
    if not files:
        return pd.DataFrame()
    dfs = []
    for f in sorted(files):
        path = os.path.join(RAW_DIR, f)
        if extension == "csv":
            dfs.append(pd.read_csv(path))
        elif extension in ("xlsx", "xls"):
            dfs.append(pd.read_excel(path))
        else:
            raise ValueError(f"Unsupported extension: {extension}")
    return pd.concat(dfs, ignore_index=True) if len(dfs) > 1 else dfs[0]


def clean(df: pd.DataFrame) -> pd.DataFrame:
    """정제: 결측 처리, 텍스트 공백 정리, 컬럼명 표준화 등."""
    if df.empty:
        return df
    out = df.copy()
    # 컬럼명 공백 제거
    out.columns = out.columns.str.strip()
    # 문자열 컬럼 공백 제거 (예: 후기 텍스트)
    for c in out.select_dtypes(include=["object"]).columns:
        out[c] = out[c].astype(str).str.strip().replace("nan", "")
    return out


def run():
    """전체 파이프라인: 로드 → 정제 → 저장."""
    os.makedirs(PREPROCESSED_DIR, exist_ok=True)
    df = load_raw("csv")
    if df.empty:
        print("data/raw/ 에 CSV 파일이 없습니다. 샘플 스키마만 저장합니다.")
        df = pd.DataFrame({
            "id": [],
            "content": [],
            "school": [],
            "country": [],
            "year": [],
        })
    df = clean(df)
    out_path = os.path.join(PREPROCESSED_DIR, "reviews_preprocessed.csv")
    df.to_csv(out_path, index=False, encoding="utf-8-sig")
    print(f"저장 완료: {out_path} (행 수: {len(df)})")
    return df


if __name__ == "__main__":
    run()
