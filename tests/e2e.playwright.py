"""
精题研习 · 浏览器端到端 E2E 回归脚本（遵循 anthropics/skills webapp-testing 规范）
用法（需先安装 python playwright: pip install playwright && playwright install chromium）：
  python C:\\Users\\18267\\.gemini\\config\\skills\\webapp-testing\\scripts\\with_server.py ^
    --server "node server.js" --port 3000 -- python tests/e2e.playwright.py
"""
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3000"


def main():
    console_errors = []
    failed_requests = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 800})
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("requestfailed", lambda r: failed_requests.append(f"{r.url}: {r.failure}"))

        # 1. 首页加载 + 原位试跑 SOP
        page.goto(BASE, wait_until="networkidle")
        assert page.locator(".katex-error").count() == 0, "首页存在 KaTeX 渲染错误"
        page.fill("#heroTryInput", "lim(x→0) (1+2x)^(1/x)")
        page.click(".hero-try-run")
        page.wait_for_selector("text=原位命中 SOP")

        # 2. 登录弹窗与 Esc 键关闭
        page.click("#navLoginBtn")
        page.wait_for_selector("#loginMask.open")
        page.keyboard.press("Escape")
        assert page.locator("#loginMask.open").count() == 0, "Esc 未能关闭登录弹窗"

        # 3. 解题页：空输入提示 + 特征值矩阵无报错 + 卡壳追问
        page.goto(f"{BASE}/#solver", wait_until="networkidle")
        page.fill("#problemInput", "")
        page.click(".btn-solve")
        page.wait_for_selector("text=先发一道题，我再开始讲。")

        page.click(".sample-chips .chip >> nth=0")
        page.wait_for_selector("text=语音已就绪，点一下就能听。", timeout=10000)
        assert page.locator(".katex-error").count() == 0, "解题页存在 KaTeX 红字报错"
        page.click(".te-stuck-btn >> nth=0")
        page.wait_for_selector("text=一句话说清")

        # 4. 移动端 390px 无横向溢出
        page.set_viewport_size({"width": 390, "height": 844})
        overflow = page.evaluate("document.documentElement.scrollWidth > window.innerWidth + 2")
        assert not overflow, "移动端 390px 出现横向溢出"

        browser.close()

    assert not console_errors, f"控制台报错: {console_errors}"
    assert not failed_requests, f"失败请求: {failed_requests}"
    print("E2E_ALL_PASSED")


if __name__ == "__main__":
    main()
