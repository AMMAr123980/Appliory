content = open('d:/Projects/Appliory-Guest-Complete-Project-fixed/appliory/lib/tool-catalog.ts', encoding='utf-8').read()
for slug in ['pdf-page-counter', 'file-size-checker', 'image-resizer']:
    idx = content.find(f'slug: "{slug}"')
    snippet = content[idx:idx+300]
    print(f'=== {slug} ===')
    print(repr(snippet))
    print()
