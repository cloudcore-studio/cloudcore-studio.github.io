"""Publish CloudCore's source and static export without rewriting Git history."""

import base64
import hashlib
import json
from pathlib import Path
import subprocess

from export_static import export

ROOT = Path(__file__).resolve().parents[1]
REPOSITORY = "mqwtzzx/Page-CloudCore"
SOURCE_DIRECTORY = "Pagina CloudCore"
PAGES_BRANCH = "gh-pages"
API = f"repos/{REPOSITORY}"


def api(method, path, payload=None, missing_ok=False):
    command = ["gh", "api", "--method", method, path]
    if payload is not None:
        command += ["--input", "-"]
    result = subprocess.run(command, input=json.dumps(payload) if payload is not None else None,
                            text=True, encoding="utf-8", capture_output=True, check=False)
    if result.returncode:
        if missing_ok and "HTTP 404" in result.stderr:
            return None
        raise RuntimeError(result.stderr.strip())
    return json.loads(result.stdout) if result.stdout.strip() else None


def blob_hash(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()


def snapshot(branch, missing_ok=False):
    ref = api("GET", f"{API}/git/ref/heads/{branch}", missing_ok=missing_ok)
    if ref is None:
        return None
    commit = api("GET", f"{API}/git/commits/{ref['object']['sha']}")
    tree = api("GET", f"{API}/git/trees/{commit['tree']['sha']}?recursive=1")
    if tree.get("truncated"):
        raise RuntimeError("GitHub returned an incomplete tree; publication cancelled.")
    return {"commit": commit["sha"], "tree": commit["tree"]["sha"],
            "files": {item["path"]: item["sha"] for item in tree["tree"] if item["type"] == "blob"}}


def publish_commit(branch, previous, files, message, author, known_blobs, parent=None, replace_tree=False):
    desired = {path: blob_hash(data) for path, data in files.items()}
    current = previous["files"] if previous else {}
    if replace_tree and set(current) - set(desired):
        raise RuntimeError("The publication branch contains unrelated files; no files were removed.")
    changes = {path: data for path, data in files.items() if desired[path] != current.get(path)}
    if previous and not changes:
        print(f"{branch}: already up to date.")
        return previous["commit"]
    entries = []
    for path, data in (files if replace_tree else changes).items():
        sha = desired[path]
        if sha not in known_blobs:
            uploaded = api("POST", f"{API}/git/blobs", {
                "content": base64.b64encode(data).decode("ascii"), "encoding": "base64"})
            if uploaded["sha"] != sha:
                raise RuntimeError(f"GitHub blob verification failed: {path}")
            known_blobs.add(sha)
        entries.append({"path": path, "mode": "100644", "type": "blob", "sha": sha})
    payload = {"tree": entries}
    if previous and not replace_tree:
        payload["base_tree"] = previous["tree"]
    tree = api("POST", f"{API}/git/trees", payload)
    commit = api("POST", f"{API}/git/commits", {
        "message": message, "tree": tree["sha"],
        "parents": [previous["commit"] if previous else parent], "author": author})
    if previous:
        # A concurrent change is rejected instead of being overwritten.
        api("PATCH", f"{API}/git/refs/heads/{branch}", {"sha": commit["sha"], "force": False})
    else:
        api("POST", f"{API}/git/refs", {"ref": f"refs/heads/{branch}", "sha": commit["sha"]})
    print(f"{branch}: {commit['sha']}")
    return commit["sha"]


def main():
    export()
    user = api("GET", "user")
    repository = api("GET", API)
    if not repository.get("permissions", {}).get("push"):
        raise RuntimeError("The current GitHub account cannot publish to this repository.")
    author = {"name": user["login"], "email": f"{user['id']}+{user['login']}@users.noreply.github.com"}
    default_branch = repository["default_branch"]
    source = snapshot(default_branch)
    previous_pages = snapshot(PAGES_BRANCH, missing_ok=True)
    known = set(source["files"].values())
    if previous_pages:
        known.update(previous_pages["files"].values())
    output = ROOT / "dist"
    public_files = {file.relative_to(output).as_posix(): file.read_bytes()
                    for file in output.rglob("*") if file.is_file()}
    source_names = ["app.py", "templates/index.html", "scripts/export_static.py",
                    "scripts/publish_pages.py", ".gitignore", "README.md", "DESIGN.md",
                    "static/images/team/sources.json"]
    source_names += [name for name in public_files if name.startswith("static/")]
    source_files = {f"{SOURCE_DIRECTORY}/{name}": (ROOT / name).read_bytes() for name in source_names}
    source_files["README.md"] = (
        "# CloudCore\n\nEstudio independiente para eventos de Minecraft.\n\n"
        "[Visitar la web](https://mqwtzzx.github.io/Page-CloudCore/)\n\n"
        "El código fuente está en [Pagina CloudCore](<Pagina CloudCore>). "
        "La rama `gh-pages` contiene únicamente la versión pública generada.\n"
    ).encode("utf-8")
    source_commit = publish_commit(default_branch, source, source_files,
                                  "Update CloudCore and prepare GitHub Pages publication", author, known)
    publish_commit(PAGES_BRANCH, previous_pages, public_files,
                   "Publish CloudCore website", author, known, parent=source_commit, replace_tree=True)
    pages = api("GET", f"{API}/pages", missing_ok=True)
    settings = {"build_type": "legacy", "source": {"branch": PAGES_BRANCH, "path": "/"}}
    if not pages or pages.get("build_type") != "legacy" or pages.get("source") != settings["source"]:
        api("PUT" if pages else "POST", f"{API}/pages", settings)
        # A push to the former source may already be building; request the new source explicitly.
        api("POST", f"{API}/pages/builds")
    print("Deployment requested. Verify GitHub Pages before sharing the public URL.")
    print("https://mqwtzzx.github.io/Page-CloudCore/")


if __name__ == "__main__":
    main()
