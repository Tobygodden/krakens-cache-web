from pathlib import Path
import base64
s=Path("index.in").read_text().replace("@BOOK@",Path("demo.json").read_text())
s=s.replace("@STRIKE@",Path("strike.js").read_text())
for name in ("vault","atlas"):
    s=s.replace("@"+name+"@", "data:image/png;base64,"+base64.b64encode(Path(name+".png").read_bytes()).decode())
Path("Golden-Kraken.html").write_text(s)
