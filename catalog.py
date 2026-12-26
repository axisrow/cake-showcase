"""Turn the local Actions CMS posts into the catalog for the custom Material template."""
import json
from pathlib import Path
import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined

def on_post_build(config):
    docs = Path(config.docs_dir)
    items = []
    products = []
    for path in sorted((docs/'blog/posts').glob('*.md')):
        post = yaml.safe_load(path.read_text(encoding='utf-8').split('---\n', 2)[1])
        photo = post['image']
        if Path(photo).name != photo or not (docs / photo).is_file():
            raise ValueError(f'{path}: missing photo {photo}')
        products.append(dict(slug=post.get('slug', path.stem), photo=photo,
                             position=int(post['position']), title=post['title'],
                             description=post['summary'], category=post['categories'][0]))
        items.append((int(post['position']), [post['title'], post['categories'][0], post['summary'], photo]))
    if sum(c[3]=='hero.webp' for _, c in items) != 1:
        raise ValueError('One cake must use hero.webp')
    data = json.dumps([c for _,c in sorted(items)], ensure_ascii=False, indent=2)
    (Path(config.site_dir)/'cakes.js').write_text('const cakes = '+data+';\n', encoding='utf-8')
    build_designs(Path(config.site_dir), docs.parent / 'overrides/designs', products)


def build_designs(site, templates, products):
    """Build subdirectory-safe pages from the same ordered CMS records as the original."""
    env = Environment(loader=FileSystemLoader(templates), autoescape=True,
                      undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)
    copy = yaml.safe_load((templates / 'uk.yml').read_text(encoding='utf-8'))
    products.sort(key=lambda item: (item['position'], item['slug']))
    for product in products:
        product.update(copy['cakes'].get(product['slug'], {}))
    by_slug = {p['slug']: p for p in products}
    # If a featured cake is retired, keep the original site buildable.
    for slug in copy['cakes']:
        by_slug.setdefault(slug, products[0])
    common = dict(products=products, by_slug=by_slug,
                  categories=list(dict.fromkeys(p['category'] for p in products)),
                  themes=copy['themes'])
    root = site / 'designs'
    root.mkdir(exist_ok=True)
    (root / 'index.html').write_text(env.get_template('choose.jinja').render(**common), encoding='utf-8')
    for theme in copy['themes']:
        if theme['id'] == 7:
            continue
        if not theme['path'].isascii() or not theme['path'].isalpha():
            raise ValueError('Invalid design path')
        out = root / theme['path']
        out.mkdir(exist_ok=True)
        page = env.get_template('store.jinja').render(theme=theme, **common)
        (out / 'index.html').write_text(page, encoding='utf-8')
