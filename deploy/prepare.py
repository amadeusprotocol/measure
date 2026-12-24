"""Build the exact read-only weights disk from pinned downloads or local GGUFs."""
import hashlib
import json
import subprocess
import sys
from pathlib import Path

def assemble(folder, files, manifest):
    target = folder / 'weights.raw'
    if target.exists():
        raise FileExistsError(target)
    tmp = folder / 'weights.raw.partial'
    with tmp.open('xb') as disk:
        for key in ('qwen','muse','qwen-mmproj','muse-mmproj','draft'):
            url = files[key]
            path = folder / url.split('?')[0].split('/')[-1]
            if not path.exists():
                part = path.with_suffix('.partial')
                subprocess.run(['curl','--fail','--location','--proto','=https','--retry','3',
                                '--continue-at','-','--output',str(part),url],check=True)
                part.rename(path)
            digest = hashlib.sha384()
            with path.open('rb') as f:
                while chunk := f.read(4 << 20):
                    digest.update(chunk)
                    disk.write(chunk)
            if digest.hexdigest() != manifest['components'][key]:
                raise ValueError('SHA-384 mismatch for '+path.name)
            print('Verified',path.name)
        if disk.tell() != manifest['size']:
            raise ValueError('Unexpected model bundle size')
        disk.write(bytes(-disk.tell() % 512))
    tmp.rename(target)

if __name__ == '__main__':
    folder = Path(sys.argv[1] if len(sys.argv)>1 else '.')
    meta = json.loads((folder/'release.json').read_text())
    files = json.loads((folder/'models.json').read_text())
    assemble(folder,files,meta)
