import asyncio
import json
import os
import re
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
EXP_DIR = ROOT / "data" / "explanations"
OUT_DIR = ROOT / "assets" / "audio" / "explain"
OUT_DIR.mkdir(parents=True, exist_ok=True)

VOICES = {
    "songhao": ("zh-CN-YunxiNeural", "-6%"),   # AI Milo: 温暖稳重男声
    "kira": ("zh-CN-XiaoyiNeural", "+8%"),     # AI Clara: 明快高能女声
}


def latex_to_spoken_zh(raw: str) -> str:
    s = raw
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
    s = re.sub(r"\$\$([\s\S]*?)\$\$", r" \1 ", s)
    s = re.sub(r"\\\[([\s\S]*?)\\\]", r" \1 ", s)
    s = re.sub(r"\\\(([\s\S]*?)\\\)", r" \1 ", s)
    s = re.sub(r"\$([^$\n]+)\$", r" \1 ", s)
    s = re.sub(r"\\lim_\{([^{}]+)\\to\s*([^{}]+)\}", r"当 \1 趋近于 \2 时的极限", s)
    s = re.sub(r"\\lim\b", "极限", s)
    for _ in range(2):
        s = re.sub(r"\\d?frac\{([^{}]+)\}\{([^{}]+)\}", r"\2 分之 \1", s)
    s = re.sub(r"\bo\(\s*x\^\{?(\d+)\}?\s*\)", r"x 的 \1 次方的高阶无穷小", s)
    s = re.sub(r"\\sqrt\{([^{}]+)\}", r"根号下 \1", s)
    s = re.sub(r"\\int_\{?([^{}\s]+)\}?\^\{?([^{}\s]+)\}?", r"从 \1 到 \2 的定积分", s)
    replacements = [
        (r"\\int\b", "积分"),
        (r"\\sum\b", "求和"),
        (r"\\sin\b", "正弦"),
        (r"\\cos\b", "余弦"),
        (r"\\tan\b", "正切"),
        (r"\\ln\b", "自然对数"),
        (r"\\log\b", "对数"),
        (r"\\det\b", "行列式"),
        (r"\\to\b|→", "趋近于"),
        (r"\\infty\b|∞", "无穷大"),
        (r"\\pi\b|π", "派"),
        (r"\\lambda\b|λ", "拉姆达"),
        (r"\\xi\b|ξ", "克西"),
        (r"\\cdot\b|·", "乘以"),
        (r"\\times\b|×", "乘以"),
        (r"\\neq\b|≠", "不等于"),
        (r"\\leq\b|≤", "小于等于"),
        (r"\\geq\b|≥", "大于等于"),
        (r"\\approx\b|≈", "约等于"),
        (r"\^\{-1\}|\^-1", "的逆"),
        (r"\^2|²", "的平方"),
        (r"\^3|³", "的三次方"),
        (r"\^\{?(\d+)\}?", r"的 \1 次方"),
        (r"(\d+)!", r"\1 的阶乘"),
        (r"\\text\{([^{}]*)\}", r"\1"),
        (r"\\[a-zA-Z]+", " "),
        (r"[{}|]", " "),
    ]
    for pat, rep in replacements:
        s = re.sub(pat, rep, s)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n{2,}", "\n", s).strip()
    return s


async def synth_one(sem: asyncio.Semaphore, path: Path):
    data = json.loads(path.read_text(encoding="utf-8"))
    tid = data.get("teacherId")
    sop_id = data.get("sopId")
    text = data.get("text", "")
    if tid not in VOICES or not sop_id or not text:
        return None
    out_file = OUT_DIR / f"{tid}__{sop_id}.mp3"
    spoken = latex_to_spoken_zh(text)
    voice, rate = VOICES[tid]
    async with sem:
        comm = edge_tts.Communicate(spoken, voice=voice, rate=rate)
        await comm.save(str(out_file))
        print(f"OK {out_file.name} ({out_file.stat().st_size // 1024} KB)")
        return out_file.name


async def main():
    files = sorted(EXP_DIR.glob("*.json"))
    sem = asyncio.Semaphore(5)
    results = await asyncio.gather(*(synth_one(sem, f) for f in files))
    ok = [r for r in results if r]
    print(f"Generated {len(ok)}/{len(files)} MP3 files.")


if __name__ == "__main__":
    asyncio.run(main())
