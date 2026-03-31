const fs = require('fs');
const filePath = 'index.html';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Unify background color
// Change `--creme` to #FFFBF2
content = content.replace(/--creme:\s*#[a-fA-F0-9]+;/, '--creme: #FFFBF2;');

// Remove background blocks from sections
const sectionsToClear = ['\\.hero', '\\.pain', '\\.recipes', '\\.bonus', '\\.social', '\\.offer', '\\.faq', '\\.footer'];
sectionsToClear.forEach(sec => {
  // Replace background property for these sections
  const regex = new RegExp(`(${sec}\\s*\\{[^}]*)background:\\s*[^;]+;`, 'g');
  content = content.replace(regex, '$1background: transparent;');
});

// Since .hero text was white/shadowed on a dark image, it now needs to be chocolate and shadow removed
content = content.replace(/(\.hero__headline\s*\{[^}]*)color:\s*var\(--branco\);/, '$1color: var(--chocolate);');
content = content.replace(/(\.hero__headline\s*\{[^}]*)text-shadow:\s*[^;]+;/, '$1text-shadow: none;');
content = content.replace(/(\.hero__sub\s*\{[^}]*)color:\s*rgba[^;]+;/, '$1color: var(--texto-corpo);');

// Since .pain text was creme on chocolate, now it needs to be chocolate
content = content.replace(/(\.pain__body\s*\{[^}]*)color:\s*#[A-Fa-f0-9]+;/, '$1color: var(--texto-corpo);');
// .pain__headline was dourado, we can keep it dourado or change it to chocolate/laranja. Let's make it chocolate per instructions.
content = content.replace(/(\.pain__headline\s*\{[^}]*)color:\s*var\(--dourado\);/, '$1color: var(--chocolate);');

// .footer text was whiteish on chocolate, change to chocolate
content = content.replace(/(\.footer\s*\{[^}]*)color:\s*rgba[^;]+;/, '$1color: var(--texto-corpo);');

// 2. Remove borders and box shadows
// We want to avoid killing the CTA button pulse shadow as that's key for conversions, 
// so we'll just target the specific cards.
// .recipe-card
content = content.replace(/(\.recipe-card\s*\{[^}]*)border:\s*[^;]+;/, '$1border: none;');
content = content.replace(/(\.recipe-card\s*\{[^}]*)box-shadow:\s*[^;]+;/, '$1box-shadow: none;');
content = content.replace(/(\.recipe-card:hover\s*\{[^}]*)box-shadow:\s*[^;]+;/, '$1box-shadow: none;');

// .bonus-card
content = content.replace(/(\.bonus-card\s*\{[^}]*)border:\s*[^;]+;/, '$1border: none;');
content = content.replace(/(\.bonus-card\s*\{[^}]*)box-shadow:\s*[^;]+;/, '$1box-shadow: none;');
content = content.replace(/(\.bonus-card:hover\s*\{[^}]*)box-shadow:\s*[^;]+;/, '$1box-shadow: none;');

// .offer__inner
content = content.replace(/(\.offer__inner\s*\{[^}]*)border:\s*[^;]+;/, '$1border: none;');
content = content.replace(/(\.offer__inner\s*\{[^}]*)box-shadow:\s*[^;]+;/, '$1box-shadow: none;');
content = content.replace(/(\.offer__inner\s*\{[^}]*)background:\s*var\(--creme\);/, '$1background: transparent;');

// .testimonial
content = content.replace(/(\.testimonial\s*\{[^}]*)border-left:\s*[^;]+;/, '$1border-left: none;');
// .testimonial__header text might need to be darker or it's already var(--chocolate)

// .faq-item
content = content.replace(/(\.faq-item\s*\{[^}]*)border-bottom:\s*[^;]+;/, '$1border-bottom: none;');
// Also in .offer__list li
content = content.replace(/(\.offer__list\s+li\s*\{[^}]*)border-bottom:\s*[^;]+;/, '$1border-bottom: none;');


// 3. Harmonic Padding - Adjust large paddings to be smoother
content = content.replace(/padding:\s*80px\s+24px\s+64px;/g, 'padding: 48px 24px 32px;');
content = content.replace(/padding:\s*64px\s+24px;/g, 'padding: 32px 24px;');
content = content.replace(/padding:\s*72px\s+24px;/g, 'padding: 32px 24px;');
content = content.replace(/padding:\s*48px\s+32px;/g, 'padding: 24px 20px;');
content = content.replace(/margin-top:\s*56px;/g, 'margin-top: 48px;');
// For responsiveness tweaks
content = content.replace(/padding:\s*48px\s+16px\s+36px;/g, 'padding: 32px 16px 24px;');

fs.writeFileSync(filePath, content, 'utf8');
console.log('index.html updated successfully.');
