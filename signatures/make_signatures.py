"""Generate one email-safe HTML signature per member (photo, name, foundation, email) plus an overview page."""
import html
import json
import os
import sys

data = json.load(open(sys.argv[1]))
out = sys.argv[2]
ORG = "COHESION Foundation"
os.makedirs(out, exist_ok=True)


def signature(m):
    name, email, photo = (html.escape(m[k]) for k in ("name", "email", "photo"))
    org = "" if m["name"].strip().lower() == ORG.lower() else (
        f'<div style="font-size:13px;color:#555555;line-height:18px;">{ORG}</div>')
    return (
        '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;">'
        '<tr>'
        '<td style="padding:0 14px 0 0;vertical-align:middle;">'
        f'<img src="{photo}" width="72" height="72" alt="{name}" '
        'style="display:block;width:72px;height:72px;border-radius:36px;border:0;">'
        '</td>'
        '<td style="vertical-align:middle;border-left:2px solid #d6d6d6;padding:0 0 0 14px;">'
        f'<div style="font-size:15px;font-weight:bold;color:#222222;line-height:20px;">{name}</div>'
        f'{org}'
        f'<div style="font-size:13px;line-height:18px;"><a href="mailto:{email}" style="color:#1a5fb4;text-decoration:none;">{email}</a></div>'
        '</td>'
        '</tr></table>'
    )


page = ('<!doctype html><html><head><meta charset="utf-8"><title>{title}</title></head>'
        '<body style="margin:24px;background:#ffffff;">{body}</body></html>')
overview = []
for m in data:
    sig = signature(m)
    with open(os.path.join(out, f'{m["user"]}.html'), "w") as f:
        f.write(page.format(title=f'Signature – {html.escape(m["name"])}', body=sig))
    overview.append(f'<p style="font:12px Arial;color:#888;margin:28px 0 8px;">{m["user"]}.html</p>{sig}')

with open(os.path.join(out, "index.html"), "w") as f:
    f.write(page.format(title="All signatures", body="".join(overview)))
print(f"wrote {len(data)} signatures + index.html to {out}")
