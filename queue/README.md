# Tuesday blog queue
One blog goes live every Tuesday. This branch is never merged into main.
Each folder is named `<publish date>-<slug>` and holds the finished page (`index.html`), the site listing lines (`meta.json`) and the approved social posts (`posts.json`).
Add a folder only after Tam approves the blog, and give it the next open Tuesday. `publish.py` puts one folder on a checkout of main.
