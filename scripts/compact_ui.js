const fs = require('fs');
const path = require('path');

function getAllFiles(dir, extList = ['.tsx', '.ts']) {
  let files = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fp = path.join(dir, file);
    const stat = fs.statSync(fp);
    if (stat.isDirectory() && file !== 'node_modules' && file !== '.next') {
      files = files.concat(getAllFiles(fp, extList));
    } else if (extList.includes(path.extname(file))) {
      files.push(fp);
    }
  }
  return files;
}

const srcDir = path.join(__dirname, '..', 'src');
const files = getAllFiles(srcDir);

const replacements = [
  // Very large radii → compact
  [/borderRadius:\s*6\b/g, 'borderRadius: 3'],
  [/borderRadius:\s*5\b/g, 'borderRadius: 2.5'],
  [/borderRadius:\s*4\b/g, 'borderRadius: 2.5'],
  // Very large section py
  [/py:\s*\{\s*xs:\s*12\s*,\s*md:\s*16\s*\}/g, 'py: { xs: 8, md: 10 }'],
  [/py:\s*\{\s*xs:\s*10\s*,\s*md:\s*14\s*\}/g, 'py: { xs: 8, md: 10 }'],
  [/py:\s*\{\s*xs:\s*10\s*,\s*md:\s*12\s*\}/g, 'py: { xs: 7, md: 9 }'],
  // Large mb spacers
  [/mb:\s*\{\s*xs:\s*12\s*,\s*md:\s*16\s*\}/g, 'mb: { xs: 8, md: 10 }'],
  [/mb:\s*\{\s*xs:\s*10\s*,\s*md:\s*14\s*\}/g, 'mb: { xs: 7, md: 9 }'],
  // Oversized heading font
  [/fontSize:\s*\{\s*xs:\s*'2\.5rem'\s*,\s*sm:\s*'3\.5rem'\s*,\s*md:\s*'4\.25rem'\s*\}/g,
    "fontSize: { xs: '2rem', sm: '2.8rem', md: '3.5rem' }"],
  [/fontSize:\s*\{\s*xs:\s*'2rem'\s*,\s*sm:\s*'2\.5rem'\s*,\s*md:\s*'3\.5rem'\s*\}/g,
    "fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' }"],
  [/fontSize:\s*\{\s*xs:\s*'2rem'\s*,\s*sm:\s*'2\.5rem'\s*,\s*md:\s*'3rem'\s*\}/g,
    "fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' }"],
  [/fontSize:\s*\{\s*xs:\s*'2rem'\s*,\s*sm:\s*'2\.75rem'\s*,\s*md:\s*'3\.25rem'\s*\}/g,
    "fontSize: { xs: '1.75rem', sm: '2.1rem', md: '2.5rem' }"],
  // Body text 1.1rem → 1rem
  [/fontSize:\s*'1\.1rem'/g, "fontSize: '1rem'"],
  [/fontSize:\s*'1\.25rem'/g, "fontSize: '1.1rem'"],
];

let totalChanged = 0;
for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;
  for (const [pat, rep] of replacements) {
    content = content.replace(pat, rep);
  }
  if (content !== original) {
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Updated: ${path.relative(srcDir, file)}`);
    totalChanged++;
  }
}
console.log(`\nDone. Updated ${totalChanged} files.`);
