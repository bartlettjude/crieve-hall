#!/usr/bin/env python3
"""Compose vertically-scrolled PNG tiles into one full-page PNG. Pure stdlib.
usage: stitch.py out.png manifest.json
manifest: {"width":W, "total":H, "tiles":[{"file":..., "y":..., "h":...}, ...]}
Tiles are pasted at their page-space y; later tiles overwrite earlier ones in overlap regions.
"""
import sys, json, zlib, struct

def read_png(path):
    data = open(path, 'rb').read()
    assert data[:8] == b'\x89PNG\r\n\x1a\n', f'not a png: {path}'
    pos, idat = 8, b''
    while pos < len(data):
        ln = struct.unpack('>I', data[pos:pos+4])[0]
        typ = data[pos+4:pos+8]
        body = data[pos+8:pos+8+ln]
        if typ == b'IHDR':
            w, h, depth, ctype = struct.unpack('>IIBB', body[:10])
            assert depth == 8 and ctype in (2, 6), f'unsupported depth={depth} ctype={ctype}'
            nch = 3 if ctype == 2 else 4
        elif typ == b'IDAT':
            idat += body
        elif typ == b'IEND':
            break
        pos += 12 + ln
    raw = zlib.decompress(idat)
    stride = w * nch
    out = bytearray(h * stride)
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        f = raw[p]; p += 1
        line = bytearray(raw[p:p+stride]); p += stride
        if f == 1:
            for i in range(nch, stride): line[i] = (line[i] + line[i-nch]) & 255
        elif f == 2:
            for i in range(stride): line[i] = (line[i] + prev[i]) & 255
        elif f == 3:
            for i in range(stride):
                a = line[i-nch] if i >= nch else 0
                line[i] = (line[i] + ((a + prev[i]) >> 1)) & 255
        elif f == 4:
            for i in range(stride):
                a = line[i-nch] if i >= nch else 0
                b = prev[i]
                c = prev[i-nch] if i >= nch else 0
                pa, pb, pc = abs(b-c), abs(a-c), abs(a+b-2*c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 255
        out[y*stride:(y+1)*stride] = line
        prev = line
    return w, h, nch, out

def write_png(path, w, h, rgb):
    raw = bytearray()
    stride = w * 3
    for y in range(h):
        raw.append(0)                       # filter: none
        raw += rgb[y*stride:(y+1)*stride]
    comp = zlib.compress(bytes(raw), 6)
    def chunk(typ, body):
        c = struct.pack('>I', len(body)) + typ + body
        return c + struct.pack('>I', zlib.crc32(typ + body) & 0xffffffff)
    png = (b'\x89PNG\r\n\x1a\n'
           + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0))
           + chunk(b'IDAT', comp)
           + chunk(b'IEND', b''))
    open(path, 'wb').write(png)

out_path, manifest_path = sys.argv[1], sys.argv[2]
m = json.load(open(manifest_path))
W, H = m['width'], m['total']
canvas = bytearray(W * H * 3)

for t in m['tiles']:
    tw, th, nch, px = read_png(t['file'])
    assert tw == W, f"tile width {tw} != {W}"
    for row in range(th):
        py = t['y'] + row
        if py < 0 or py >= H:
            continue
        src = row * tw * nch
        dst = py * W * 3
        if nch == 3:
            canvas[dst:dst + W*3] = px[src:src + W*3]
        else:
            for x in range(W):
                s = src + x*4
                d = dst + x*3
                canvas[d:d+3] = px[s:s+3]

write_png(out_path, W, H, canvas)
print(f'{out_path}  {W}x{H}  ({len(m["tiles"])} tiles)')
