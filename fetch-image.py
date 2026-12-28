import concurrent.futures, hashlib, json, pathlib, subprocess
root = pathlib.Path("oci")
blobs = root / "blobs/sha256"
blobs.mkdir(parents=True, exist_ok=True)
def get(url,*args):
    return subprocess.check_output(["curl","-fsSL","--retry","3",url,*args])
token=json.loads(get("https://ghcr.io/token?scope=repository:prusa3d/prusa-connect:pull&service=ghcr.io"))["token"]
def fetch(digest,kind="blobs"):
    h=digest.split(":")[1]
    path=blobs/h
    data=path.read_bytes() if path.exists() else get("https://ghcr.io/v2/prusa3d/prusa-connect/"+kind+"/"+digest,"-H","Authorization: Bearer "+token,"-H","Accept: application/vnd.oci.image.index.v1+json, application/vnd.oci.image.manifest.v1+json")
    if hashlib.sha256(data).hexdigest()!=h: raise ValueError(digest)
    path.write_bytes(data)
    return data
index=json.loads(fetch("sha256:aa5304de0ead76ab868da2639a42b877f7080cc9e70274ed98e26df9fef079f0","manifests"))
index["manifests"]=[m for m in index["manifests"] if m["platform"]["architecture"] in ("amd64","arm64")]
for m in index["manifests"]:
    doc=json.loads(fetch(m["digest"],"manifests"))
    print(m["platform"],flush=True)
    with concurrent.futures.ThreadPoolExecutor(5) as pool:
        for _ in pool.map(fetch,[d["digest"] for d in [doc["config"],*doc["layers"]]]): pass
(root/"index.json").write_text(json.dumps(index))
(root/"oci-layout").write_text('{"imageLayoutVersion":"1.0.0"}')
