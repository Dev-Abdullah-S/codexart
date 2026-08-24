const fs = require('fs');
const path = require('path');

function getAllFiles(dir, extList = ['.tsx', '.ts']) {
  let files = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.next') {
        files = files.concat(getAllFiles(filePath, extList));
      }
    } else if (extList.includes(path.extname(file))) {
      files.push(filePath);
    }
  }
  return files;
}

const srcDir = path.join(__dirname, '..', 'src');
const files = getAllFiles(srcDir);

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;

  // Replace Typography with fontWeight, letterSpacing, etc. when not in sx
  // Pattern 1: <Typography ... fontWeight={800} ...>
  // Let's replace simple prop occurrences
  // In MUI, Typography supports sx={{ fontWeight: 800, letterSpacing: '-0.02em', ... }}

  // Handle: <Typography ... sx={{ ... }} fontWeight={...}> -> merge into sx
  // Or: <Typography ... fontWeight={...}> -> <Typography ... sx={{ fontWeight: ... }}>

  // Regex to find Typography tags
  content = content.replace(/<Typography([^>]*?)>/g, (match, props) => {
    let p = props;
    let fontWeightMatch = p.match(/\s+fontWeight=\{?([0-9]+|['"][^'"]+['"])\}?/);
    let letterSpacingMatch = p.match(/\s+letterSpacing=\{?(['"][^'"]+['"])\}?/);
    let displayMatch = p.match(/\s+display=\{?(['"][^'"]+['"])\}?/);

    if (!fontWeightMatch && !letterSpacingMatch && !displayMatch) {
      return match;
    }

    let extraSx = [];
    if (fontWeightMatch) {
      extraSx.push(`fontWeight: ${fontWeightMatch[1]}`);
      p = p.replace(fontWeightMatch[0], '');
    }
    if (letterSpacingMatch) {
      extraSx.push(`letterSpacing: ${letterSpacingMatch[1]}`);
      p = p.replace(letterSpacingMatch[0], '');
    }
    if (displayMatch) {
      extraSx.push(`display: ${displayMatch[1]}`);
      p = p.replace(displayMatch[0], '');
    }

    if (extraSx.length > 0) {
      if (p.includes('sx={{')) {
        p = p.replace(/sx=\{\{([^}]*?)\}\}/, (sxMatch, innerSx) => {
          return `sx={{ ${innerSx.trim() ? innerSx.trim() + ', ' : ''}${extraSx.join(', ')} }}`;
        });
      } else if (p.includes('sx={')) {
        // If sx is a function or variable, append or wrap
        p = p.replace(/sx=\{([^}]+)\}/, (sxMatch, innerSx) => {
          return `sx={(theme) => ({ ...(${innerSx})(theme), ${extraSx.join(', ')} })}`;
        });
      } else {
        p = `${p} sx={{ ${extraSx.join(', ')} }}`;
      }
    }

    return `<Typography${p}>`;
  });

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Updated ${path.relative(srcDir, file)}`);
  }
}
console.log('Finished updating Typography props.');
