"""Turn the local Actions CMS posts into the catalog for the custom Material template."""
import json
from pathlib import Path
import yaml

def on_post_build(config):
    docs = Path(config.docs_dir)
    items = []
    for path in sorted((docs/'blog/posts').glob('*.md')):
        post = yaml.safe_load(path.read_text(encoding='utf-8').split('---\n', 2)[1])
        photo = post['image']
        if Path(photo).name != photo or not (docs / photo).is_file():
            raise ValueError(f'{path}: missing photo {photo}')
        items.append((int(post['position']), [post['title'], post['categories'][0], post['summary'], photo]))
    if sum(c[3]=='hero.webp' for _, c in items) != 1:
        raise ValueError('One cake must use hero.webp')
    data = json.dumps([c for _,c in sorted(items)], ensure_ascii=False, indent=2)
    (Path(config.site_dir)/'cakes.js').write_text('const cakes = '+data+';\n', encoding='utf-8')
