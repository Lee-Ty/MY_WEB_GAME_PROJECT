# Hàm dùng chung để sinh cảnh JSON cho Sa Bàn Giao Thông
import json, math, copy, os, pathlib, random, re

ROOT = os.environ.get('SABAN_ROOT') or str(pathlib.Path(__file__).resolve().parents[4]).replace('\\', '/')
BASE = json.load(open(ROOT + '/data/video_mau/video6_mo_cua_xe_mat_an_toan_2.json', encoding='utf8'))
FOOT = 'Follow Lái Cứng để không mất tiền oan · #LaiCung #LaiXeAnToan'
LAWNOTE = ' (tóm tắt, đối chiếu văn bản gốc)'


def P(x, y, v=30, wait=0, sig='', go=None):
    p = {"x": round(x, 3), "y": round(y, 3), "v": v, "wait": wait, "sig": sig}
    if go is not None:
        p["go"] = go
    return p


def veh(id, name, type, color, start, pts, end='hide', fx=None, hideAt=0, v0=None, keep=True,
        main=False, style=None, **kw):
    v = {"id": id, "name": name, "type": type, "color": color, "start": start, "pts": pts,
         "obey": False, "keep": keep, "end": end, "rec": None, "fx": fx or [], "hideAt": hideAt,
         "v0": 0, "react": 0, "stopLamp": True, "v0kmh": pts[0]['v'] if v0 is None else v0,
         "lights": "", "blinkRate": 1.5, "blinkGlow": 1, "hazAlways": False, "hzIcon": False,
         "blinkSound": "", "skid": "off", "hl": False, "hlFrom": 0, "hlTo": 0, "hlColor": "#ffe100",
         "hlRate": 2, "hlW": 0.3, "hlGlow": 0.8, "hlGlowA": 2}
    if main:
        v["showSpeed"] = True
    if style:
        v["style"] = style
    v.update(kw)
    return v


def park(id, x, y, color, heading='up', type='car', start=0, name='xe đứng yên', **kw):
    """Xe đứng yên (đỗ hoặc chờ đèn)."""
    d = {'up': (0, -.05), 'down': (0, .05), 'left': (-.05, 0), 'right': (.05, 0)}[heading]
    return veh(id, name, type, color, start,
               [P(x, y, 0), P(x + d[0], y + d[1], 2)], end='stop', v0=0, **kw)


def fx(type, t, dur, **kw):
    f = {"type": type, "t": round(t, 2), "dur": dur, "snd": ""}
    f.update(kw)
    return f


def lamp(mode='none', plan=None, num=False):
    return {"mode": mode, "g": 15, "y": 3, "r": 20, "off": 0, "num": num, "plan": plan or []}


def head(plan, R='none', orient='v', num=False):
    return {"main": lamp('manual', plan, num), "L": lamp(), "S": lamp(), "R": lamp(R),
            "style": "3", "orient": orient, "ox": 0, "oy": 0, "hide": False, "dark": "dark"}


def light(up, down, left, right, num=False):
    return {"on": True, "box": False, "gv": 10, "gh": 10, "y": 3, "ar": 1, "off": 0, "num": num,
            "heads": {"up": head(up, num=num), "down": head(down, num=num),
                      "left": head(left, num=num), "right": head(right, num=num)}}


def road(id, dir, c, a, b, lanes=2, **kw):
    r = {"id": id, "dir": dir, "c": c, "a": a, "b": b, "lanes": lanes, "solid": 20, "center": "double",
         "centerNear": False, "lane": "auto", "median": "none", "medW": 0.6, "medStyle": "concrete",
         "medOpen": "", "openW": 7, "stopStyle": "single", "boxLen": 4, "boxText": True, "busA": "none",
         "busB": "none", "busLine": "solid", "busFill": True, "lanesA": 0, "lanesB": 0}
    r.update(kw)
    return r


def pop(id, t, dur, theme, kicker, title, body, law='', pos='top', dy=0):
    return {"id": id, "on": True, "t": t, "dur": dur, "atEnd": False, "pos": pos, "theme": theme,
            "title": title, "signs": [], "law": law, "autoLaw": False, "body": body, "size": 1,
            "bar": False, "kicker": kicker, "footer": FOOT, "dx": 0, "dy": dy, "wpct": 100}


def cut(id, t, label, fade=0.9, clear=True, **kw):
    c = {"id": id, "t": t, "fade": fade, "clear": clear, "label": label}
    c.update(kw)
    return c


def zoom(id, t, dur, x, y, mag=1.8, color='#ffd21f', caption='', px=75, py=37, size=30, target='point'):
    return {"id": id, "on": True, "t": t, "dur": dur, "target": target, "x": x, "y": y, "mag": mag,
            "shape": "circle", "size": size, "px": px, "py": py, "color": color, "line": True,
            "caption": caption}


def cue(t, x, y, zoom, trans=0, mode='point', vid='main'):
    return {"t": t, "mode": mode, "vid": vid, "x": x, "y": y, "zoom": zoom, "trans": trans}


_N = [0]


def obj(k, x, y, r=0, **kw):
    _N[0] += 1
    o = {"id": f"o{k}{_N[0]}", "k": k, "x": x, "y": y, "r": r, "tOn": 0, "tOff": 0}
    o.update(kw)
    return o


def sign(sid, variant, x, y, size=2.6, **kw):
    return obj('sign', x, y, sid=sid, variant=variant, value='', plate='', size=size, **kw)


MAU_TUA = ['son', 'cham', 'la', 'tim', 'ngoc', 'hoe', 'hong', 'dem']      # bộ màu tựa đề, khớp TDMAU trong src/modules/tuade.js


def mau_tua_de(title):
    """Màu tựa đề ngẫu nhiên cho clip mới, tránh màu của 3 clip gần nhất trong data/video_mau.
    Cảnh cùng tiêu đề đã giao rồi thì giữ đúng màu cũ; chạy lại bộ sinh không bị đổi màu."""
    ds = []
    for f in pathlib.Path(ROOT, 'data/video_mau').glob('video*.json'):
        m = re.match(r'video(\d+)_.*?(?:_(\d+))?\.json$', f.name)
        c = json.load(open(f, encoding='utf8')) if m else {}
        td = c.get('tuaDe') or {}
        if td.get('on'):
            ds.append((int(m[1]), int(m[2] or 1), c.get('title'), td.get('mau') or 'son'))
    ds.sort()
    cu = [m for _, _, t, m in ds if t == title]
    if cu:
        return cu[-1]
    gan = list({n: m for n, _, _, m in ds}.items())[-3:]              # mỗi số video lấy bản mới nhất
    return random.Random(title).choice([m for m in MAU_TUA if m not in [q for _, q in gan]])


def scene(title, mainId, roads, lights, objs, vehicles, popups, cuts, score, cues, zooms, end,
          camzoom=36, env=None, view=None, mapo=None):
    S = {k: copy.deepcopy(BASE[k]) for k in ['horns', 'siren', 'blink', 'crash', 'env', 'view', 'map',
                                               'titleStyle', 'popPresets', 'review', 'popupsOn']}
    S.update({"tuaDe": {"on": True, "dai": 1, "logo": True, "mau": mau_tua_de(title)}, "title": title, "titleDur": 3, "tip": "", "mainId": mainId, "roads": roads,
              "lights": lights, "objs": objs, "vehicles": vehicles, "popups": popups, "cuts": cuts,
              "zooms": zooms,
              "score": {"on": True, "t": score[0], "title": "KẾT QUẢ", "pos": "bottom", "size": 1, "dy": 0,
                        "items": [{"label": l, "ok": ok} for l, ok in score[1]]},
              "camera": {"zoom": camzoom, "offY": 0, "vid": "main", "cues": cues},
              "rec": {"from": 0, "to": end, "restart": True, "fps": 60, "rate": 20, "frame": "doc"}})
    S['view'].update({"speed": "each", "yzone": "off", "blockTalk": "off", "flash": "off", "skid": "off"})
    S['view'].pop('skid', None)
    S['map'].update({"autoScene": False})
    S['crash'].update({"on": True, "stop": True, "avoid": False})
    if env:
        S['env'].update(env)
    if view:
        S['view'].update(view)
    if mapo:
        S['map'].update(mapo)
    ids = [v['id'] for v in vehicles]
    assert len(ids) == len(set(ids)), [i for i in ids if ids.count(i) > 1]
    return S


def rec_track(segs, hz=60):
    """CŨ, KHÔNG DÙNG cho cảnh mới: người dùng yêu cầu mọi xe đi bằng Lịch trình. Giữ để chạy lại cảnh cũ.
    Tạo bản ghi chuyển động. segs: danh sách (x0,y0,x1,y1,dur,heading,sig,kiểu).
    kiểu: 'lin' đều, 'dec' giảm tốc tới 0, 'acc' tăng tốc từ 0, 'io' tăng rồi giảm."""
    rows = []
    for (x0, y0, x1, y1, dur, h, sig, mode) in segs:
        n = max(1, int(round(dur * hz)))
        L = math.hypot(x1 - x0, y1 - y0)
        for i in range(n):
            u = i / n
            if mode == 'lin':
                s, ds = u, L / dur
            elif mode == 'dec':
                s, ds = 1 - (1 - u) ** 2, 2 * (1 - u) * L / dur
            elif mode == 'acc':
                s, ds = u * u, 2 * u * L / dur
            else:
                s, ds = u * u * (3 - 2 * u), 6 * u * (1 - u) * L / dur
            rows.append([round(x0 + (x1 - x0) * s, 3), round(y0 + (y1 - y0) * s, 3), round(h, 4),
                         round(ds, 3), sig, 0, 0])
    x1, y1, h, sig = segs[-1][2], segs[-1][3], segs[-1][5], segs[-1][6]
    rows.append([x1, y1, round(h, 4), 0, sig, 0, 0])
    return rows


def save(S, path):
    json.dump(S, open(path, 'w', encoding='utf8'), ensure_ascii=False)
