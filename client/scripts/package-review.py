from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
root=Path(__file__).resolve().parents[2]/'docs'
with ZipFile(root/'sernite-hr-review.zip','w',ZIP_DEFLATED,compresslevel=6) as z:
    for name in ['hr-presentation.html','detailed-progress.md','delivery-status.md','business-workspace.md','content-handoff.md','local-preview-guide.md','hosting-handoff.md','api-docs.md','architecture.md','beginner-guide-hinglish.md','hr-demo-script.md','sernite-30-page-overview.png','page-status.json','demo-recording/sernite-preview.webm']:
        z.write(root/name,name)
    for p in sorted((root/'screenshots'/'desktop').glob('*.png')):
        z.write(p,p.relative_to(root))
print('Created docs/sernite-hr-review.zip')


