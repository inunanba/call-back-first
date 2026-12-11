#!/usr/bin/env python3
"""Generates the Open Graph images (og/*.png) and per-score share pages (s/*.html).
Each score bucket gets its own share page whose og:image shows that score, so a
shared link previews the player's actual result on X / Farcaster / chat apps,
even though the site is fully static. Needs Google Chrome for headless screenshots."""
import subprocess, pathlib, html, tempfile, os
ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://inunanba.github.io/call-back-first/"
RANKS = [(110,"Family Firewall","🛡️"),(90,"Scam Spotter","🔍"),(70,"Careful Caller","📞"),(40,"Almost Fooled","😬"),(0,"Scam Bait","🎣")]
def rank(p): return next(r for r in RANKS if p >= r[0])
CSS = """*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:'Noto Sans','DejaVu Sans',sans-serif;background:#fff7ec;color:#1d2433;position:relative}
.l{position:absolute;left:70px;top:60px;width:640px}.k{font-size:30px;font-weight:800;color:#ff6b4a;letter-spacing:2px;text-transform:uppercase}
h1{font-size:84px;line-height:1;margin:14px 0 18px;letter-spacing:-2px}p{font-size:32px;color:#4b5366;line-height:1.3}
.s{font-size:150px;font-weight:900;line-height:1;margin-top:10px}.s small{font-size:50px;color:#8a90a0}.r{font-size:46px;font-weight:800;margin-top:6px}
.ph{position:absolute;right:80px;top:50px;width:300px;height:540px;background:#11151f;border-radius:44px;padding:16px;box-shadow:0 20px 40px rgba(0,0,0,.2)}
.sc{background:#f4f5f9;border-radius:30px;height:100%;padding:24px 18px}.cl{background:#fff;border-radius:18px;padding:14px;font-size:22px;margin-bottom:14px}
.bt{border-radius:16px;padding:14px;font-size:22px;font-weight:800;color:#fff;margin-bottom:12px;text-align:center}
.f{position:absolute;left:70px;bottom:40px;font-size:24px;color:#8a6a45;font-weight:700}"""
PHONE = """<div class="ph"><div class="sc"><div class="cl">📞 <b>Unknown number</b><br>“Grandma, it's me… I need bail money tonight. Don't tell Mom.”</div>
<div class="bt" style="background:#d93b3b">✗ Send the money</div><div class="bt" style="background:#1f9d63">↩ Hang up &amp; call back</div><div class="bt" style="background:#e6a100">? Ask a question</div></div></div>"""
def page(inner):
    return f"<!doctype html><meta charset=utf-8><style>{CSS}</style><body>{inner}{PHONE}<div class=f>Built for poidh bounty #1586 · poidh.xyz/base/bounty/1586</div></body>"
def shot(htmltext, out):
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
        f.write(htmltext); p = f.name
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=1",
                    "--window-size=1200,630",f"--screenshot={out}",f"file://{p}"],check=True,capture_output=True)
    os.unlink(p)
def main():
    shot(page("<div class=l><div class=k>3-minute family scam drill</div><h1>Call Back First</h1><p>AI can clone a voice and fake a video call. Can you choose the right move in 12 real-world situations?</p></div>"), ROOT/"og/og.png")
    for b in range(0, 121, 5):
        r = rank(b)
        shot(page(f"<div class=l><div class=k>Call Back First · my score</div><div class=s>{b}<small> / 120</small></div><div class=r>{r[2]} {r[1]}</div><p style='margin-top:16px'>Can you beat me at spotting AI scams?</p></div>"), ROOT/f"og/score-{b}.png")
        title = f"I scored {b}/120 on Call Back First — {r[1]}"
        (ROOT/f"s/{b}.html").write_text(f"""<!doctype html><html lang=en><head><meta charset=utf-8>
<title>{html.escape(title)}</title>
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="A 3-minute AI scam drill for the whole family. Can you beat this score? Built for poidh bounty #1586.">
<meta property="og:image" content="{BASE}og/score-{b}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:url" content="{BASE}s/{b}.html"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{BASE}og/score-{b}.png">
<meta http-equiv="refresh" content="0; url=../"><link rel="canonical" href="{BASE}"></head>
<body><p><a href="../">Play Call Back First</a></p></body></html>
""")
if __name__ == "__main__": main()
