"""Forward the guest's one pool socket to the operator-selected TCP endpoint."""
import os
import socket
from urllib.parse import urlsplit

def endpoint():
    raw = os.getenv('AMA_POOL_URL') or 'tcp://amallm.ddns.net:3334'
    url = urlsplit(raw if '://' in raw else 'tcp://' + raw)
    if (url.scheme != 'tcp' or not url.hostname or not url.port or url.username is not None
            or url.path not in ('','/') or url.query or url.fragment or url.hostname.startswith('-')
            or any(c.isspace() for c in raw) or '%' in url.hostname):
        raise ValueError('AMA_POOL_URL must be tcp://host:port')
    host = f'[{url.hostname}]' if ':' in url.hostname else url.hostname
    return f'{host}:{url.port}'

def forward():
    target = endpoint()
    sock = socket.socket()
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_BINDTODEVICE, b'ama-snp2\0')
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    sock.bind(('10.89.4.9',3334))
    sock.listen(128)
    os.dup2(sock.fileno(),3)
    os.set_inheritable(3,True)
    os.setgroups([])
    os.setgid(65534)
    os.setuid(65534)
    proxy = '/usr/lib/systemd/systemd-socket-proxyd'
    os.execve(proxy,[proxy,target],{'LISTEN_PID':str(os.getpid()),'LISTEN_FDS':'1'})

if __name__ == '__main__':
    forward()
