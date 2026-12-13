"""Outil minimal pour app.asar : extract <asar> <dir> | pack <asar_origine> <dir> <asar_sortie>.
pack reprend l'archive d'origine et remplace chaque fichier présent dans <dir> (mêmes chemins)."""
import struct, json, hashlib, os, sys

BLOCK = 4 * 1024 * 1024


def read(path):
    raw = open(path, 'rb').read()
    hs = struct.unpack('<I', raw[4:8])[0]
    js = struct.unpack('<I', raw[12:16])[0]
    header = json.loads(raw[16:16 + js])
    return raw, header, 8 + hs


def walk(node, prefix=''):
    for name, v in node['files'].items():
        p = prefix + name
        if 'files' in v:
            yield from walk(v, p + '/')
        else:
            yield p, v


def extract(asar, out):
    raw, header, base = read(asar)
    for p, v in walk(header):
        data = raw[base + int(v['offset']): base + int(v['offset']) + v['size']]
        dest = os.path.join(out, p)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        open(dest, 'wb').write(data)
    print('extrait', sum(1 for _ in walk(header)), 'fichiers')


def integrity(data):
    blocks = [hashlib.sha256(data[i:i + BLOCK]).hexdigest() for i in range(0, max(len(data), 1), BLOCK)]
    return {'algorithm': 'SHA256', 'hash': hashlib.sha256(data).hexdigest(), 'blockSize': BLOCK, 'blocks': blocks}


def pack(orig, src, out):
    raw, header, base = read(orig)
    files = sorted(walk(header), key=lambda pv: int(pv[1]['offset']))
    blob = bytearray()
    changed = []
    for p, v in files:
        data = raw[base + int(v['offset']): base + int(v['offset']) + v['size']]
        cand = os.path.join(src, p)
        if os.path.exists(cand):
            new = open(cand, 'rb').read()
            if new != data:
                changed.append(p)
                data = new
        v['offset'] = str(len(blob))
        v['size'] = len(data)
        v['integrity'] = integrity(data)
        blob += data
    hj = json.dumps(header, separators=(',', ':'), ensure_ascii=False).encode('utf-8')
    aligned = (len(hj) + 3) & ~3
    head = struct.pack('<4I', 4, aligned + 8, aligned + 4, len(hj)) + hj + b'\0' * (aligned - len(hj))
    open(out, 'wb').write(head + bytes(blob))
    print('modifiés:', changed, '| taille', len(head) + len(blob))


if __name__ == '__main__':
    if sys.argv[1] == 'extract':
        extract(sys.argv[2], sys.argv[3])
    else:
        pack(sys.argv[2], sys.argv[3], sys.argv[4])
