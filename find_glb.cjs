const fs = require('fs');
const path = require('path');

function findGLB(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git') {
        findGLB(fullPath);
      }
    } else if (file.endsWith('.glb')) {
      console.log('Found:', fullPath, 'Size:', fs.statSync(fullPath).size);
    }
  }
}

findGLB(process.cwd());
