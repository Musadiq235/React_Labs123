const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}

const projects = fs.readdirSync(rootDir).filter(file => {
  return fs.statSync(path.join(rootDir, file)).isDirectory() && file.startsWith('project-');
});

let indexHtmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>React Labs 12 - Projects</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 2rem; background: #f8fafc; color: #0f172a; }
    h1 { color: #3b82f6; text-align: center; margin-bottom: 2rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem; }
    .card { background: white; padding: 1.5rem; border-radius: 0.5rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); text-decoration: none; color: #1e293b; transition: all 0.2s; display: flex; align-items: center; justify-content: center; text-align: center; font-weight: 600; border: 1px solid #e2e8f0; }
    .card:hover { transform: translateY(-4px); box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); border-color: #3b82f6; color: #3b82f6; }
  </style>
</head>
<body>
  <h1>React Labs 12 Projects</h1>
  <div class="grid">
`;

for (const project of projects) {
  console.log(`\n=== Building ${project} ===`);
  const projectPath = path.join(rootDir, project);
  
  if (!fs.existsSync(path.join(projectPath, 'package.json'))) {
    console.log(`Skipping ${project} because it has no package.json`);
    continue;
  }
  
  // Update vite.config.js to use relative base
  const viteConfigPath = path.join(projectPath, 'vite.config.js');
  if (fs.existsSync(viteConfigPath)) {
    let viteConfig = fs.readFileSync(viteConfigPath, 'utf8');
    if (!viteConfig.includes("base:")) {
      if (viteConfig.includes("plugins: [react()],")) {
        viteConfig = viteConfig.replace('plugins: [react()],', 'plugins: [react()],\n  base: "./",');
        fs.writeFileSync(viteConfigPath, viteConfig);
        console.log(`Updated vite.config.js with base: './' for ${project}`);
      } else if (viteConfig.includes("plugins: [react()]")) {
        viteConfig = viteConfig.replace('plugins: [react()]', 'plugins: [react()],\n  base: "./"');
        fs.writeFileSync(viteConfigPath, viteConfig);
        console.log(`Updated vite.config.js with base: './' for ${project}`);
      }
    }
  }
  
  // Install dependencies and build
  try {
    console.log(`Installing dependencies for ${project}...`);
    execSync('npm install --no-audit --no-fund', { cwd: projectPath, stdio: 'inherit' });
    
    console.log(`Running build for ${project}...`);
    execSync('npm run build', { cwd: projectPath, stdio: 'inherit' });
    
    // Move dist to root dist
    const projectDist = path.join(projectPath, 'dist');
    if (fs.existsSync(projectDist)) {
      const targetDist = path.join(distDir, project);
      if (fs.existsSync(targetDist)) {
        fs.rmSync(targetDist, { recursive: true, force: true });
      }
      // using fs.cpSync for Node >= 16
      fs.cpSync(projectDist, targetDist, { recursive: true });
      console.log(`Copied ${project}/dist to root dist/${project}`);
      
      // Add to index
      const projectName = project.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      indexHtmlContent += `    <a href="./${project}/" class="card">${projectName}</a>\n`;
    } else {
      console.error(`Error: dist folder not found for ${project}`);
    }
  } catch (error) {
    console.error(`Build failed for ${project}:`, error.message);
  }
}

indexHtmlContent += `
  </div>
</body>
</html>
`;

fs.writeFileSync(path.join(distDir, 'index.html'), indexHtmlContent);
console.log('\nAll builds completed successfully. Ready for deployment!');
