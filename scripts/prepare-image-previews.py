"""Encode display copies without cropping or modifying any original asset."""
import argparse
import json
from pathlib import Path
from shutil import copyfile

from PIL import Image, ImageOps

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--report', type=Path, help='Write original and display byte sizes as JSON')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
output = root / 'src/assets/previews'
output.mkdir(parents=True, exist_ok=True)
sources = {
    'cindysense': 'src/assets/projects/cindysense/cindysense-cover.png',
    'security-incident-automation': 'src/assets/projects/security-incident-automation/kql-detection.png',
    'bounce': 'src/assets/projects/bounce/bounce-home.png',
    'wildfire-detection': 'src/assets/projects/wildfire/confusion-matrix.png',
    'jet-engine-health': 'src/assets/projects/jet-engine/health-index-prediction.png',
    'profile': 'src/assets/profile/syafi-aiman.jpg',
    'bounce-ai-generation': 'src/assets/projects/bounce/bounce-ai-generation.png',
    'bounce-itinerary': 'src/assets/projects/bounce/bounce-itinerary.png',
    'bounce-planner': 'src/assets/projects/bounce/bounce-planner.png',
    'cindysense-architecture': 'src/assets/projects/cindysense/cindysense-architecture.webp',
    'cindysense-coaching': 'src/assets/projects/cindysense/cindysense-coaching.webp',
    'cindysense-live': 'src/assets/projects/cindysense/cindysense-live.webp',
    'cindysense-performance': 'src/assets/projects/cindysense/cindysense-performance.webp',
    'jet-clean-vs-noisy': 'src/assets/projects/jet-engine/clean-vs-noisy-prediction.png',
    'jet-sensor-correlation': 'src/assets/projects/jet-engine/sensor-correlation-heatmap.png',
    'jet-sensor-trends': 'src/assets/projects/jet-engine/normalized-sensor-trends.png',
    'security-automation-processing': 'src/assets/projects/security-incident-automation/automation-processing.png',
    'security-attack-correlation': 'src/assets/projects/security-incident-automation/attack-correlation.png',
    'security-servicenow-incidents': 'src/assets/projects/security-incident-automation/servicenow-incidents.png',
    'wildfire-actual-vs-predicted': 'src/assets/projects/wildfire/actual-vs-predicted.png',
    'wildfire-residual-error': 'src/assets/projects/wildfire/residual-error.png',
    'wildfire-training-validation-loss': 'src/assets/projects/wildfire/training-validation-loss.png',
}
project_keys = {'cindysense', 'security-incident-automation', 'bounce', 'wildfire-detection', 'jet-engine-health'}
card_sizes = '(max-width: 560px) calc(100vw - 54px), (max-width: 840px) calc(100vw - 82px), (max-width: 1304px) calc(58.33vw - 92px), 670px'
detail_sizes = '(max-width: 560px) calc(100vw - 68px), (max-width: 1152px) calc(100vw - 110px), 1042px'
imports = []
entries = []
originals = []
report = []
for key, source in sources.items():
    image = ImageOps.exif_transpose(Image.open(root / source))
    middle = 768 if key == 'bounce' else min(800, image.width)
    maximum = 1440 if key in project_keys else 2048
    widths = sorted({min(width, image.width) for width in ([400, 800] if key == 'profile' else [400, middle, 1440, maximum])})
    if key == 'bounce':
        widths = sorted(set([*widths, image.width]))  # Include a 2x wide-dialog copy.
    variant_sizes = []
    names = {}
    prefix = ''.join(part.title() for part in key.split('-'))
    original_name = prefix + 'Original'
    if key != 'profile':
        imports.append(f"import {original_name} from '../{source.removeprefix('src/')}';")
    originals.append(original_name)
    for width in widths:
        height = round(image.height * width / image.width)
        resized = image.resize((width, height), Image.Resampling.LANCZOS)
        target = output / f'{key}-{width}.webp'
        if key == 'profile':
            resized.convert('RGB').save(target, 'WEBP', quality=86, method=6)
        elif key == 'bounce':
            # The photographic backdrop dominates lossless encodings. Keep the
            # original PNG for pixel-perfect zoom; use high quality for display.
            resized.save(target, 'WEBP', quality=92, method=6)
        elif Path(source).suffix == '.webp':
            if width == image.width:
                copyfile(root / source, target)
            else:
                resized.save(target, 'WEBP', quality=95, method=6)
        else:
            # Preserve small text and chart lines in screenshots and diagrams.
            resized.save(target, 'WEBP', lossless=True, method=6)
        name = prefix + str(width)
        names[width] = name
        variant_sizes.append({'path': str(target.relative_to(root)).replace('\\', '/'), 'width': width, 'bytes': target.stat().st_size})
        print(target.name, target.stat().st_size)
    # Resampling flat UI screenshots can cost more than the native lossless
    # encoding. Omit variants substantially heavier than a larger candidate.
    selected = [variant for variant in variant_sizes if not any(
        larger['width'] > variant['width'] and larger['bytes'] * 1.1 < variant['bytes']
        for larger in variant_sizes
    )]
    widths = [variant['width'] for variant in selected]
    imports.extend(f"import {names[variant['width']]} from '../{variant['path'].removeprefix('src/')}';" for variant in selected)
    variants = [f'${{{names[width]}}} {width}w' for width in widths]
    sizes = '(max-width: 560px) calc(100vw - 40px), (max-width: 840px) 400px, 360px' if key == 'profile' else detail_sizes
    fallback = names[next((width for width in widths if width >= middle), widths[-1])]
    entries.append((key, f"{{ src: {fallback}, srcSet: `{', '.join(variants)}`, sizes: '{sizes}' }}"))
    report.append({'key': key, 'original': source, 'originalBytes': (root / source).stat().st_size, 'variants': selected})
lines = ['// Responsive encodings of the original portfolio images. Full-resolution detail assets stay unchanged.', *imports, '', 'export const projectPreviews = {']
lines.extend(f"  '{key}': {value.replace(detail_sizes, card_sizes)}," for key, value in entries if key in project_keys)
lines.extend(['};', '', 'export const profilePreview = ' + dict(entries)['profile'] + ';', '', '// Only display elements use these copies. Lightboxes keep image.src from projects.js.', 'export const imagePreviews = {'])
lines.extend(f'  [{original}]: {value},' for original, (_, value) in zip(originals, entries) if original != 'ProfileOriginal')
lines.extend(['};', ''])
(root / 'src/data/imagePreviews.js').write_text('\n'.join(lines), encoding='utf-8')
if args.report:
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
