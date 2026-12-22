// CSL 스타일을 Zotero에 설치하지 않고, Zotero에 들어 있는 citeproc-js로 바로 렌더링해 본다.
// 출력은 본문 인용(아이템별)과 참고문헌 목록(텍스트).
//
// 사용법:
//   node render-csl.js <citeproc.js> <locale 폴더> <style.csl> <items.json>
//
// citeproc.js와 locale 폴더는 Zotero 설치본의 omni.ja(zip 파일)에 들어 있다. 압축을 푼 뒤:
//   <풀린 폴더>/chrome/content/zotero/xpcom/citeproc.js
//   <풀린 폴더>/chrome/content/zotero/locale/csl/        (locales-en-US.xml, locales-ko-KR.xml ...)
// omni.ja 위치: Windows  C:\Program Files\Zotero\app\omni.ja
//               macOS    /Applications/Zotero.app/Contents/Resources/app/omni.ja
// 압축 풀기는 임시 폴더에서 한다(예: unzip -q omni.ja -d <임시폴더>).
//
// node가 없으면 VS Code에 들어 있는 Electron을 node처럼 쓸 수 있다:
//   ELECTRON_RUN_AS_NODE=1 "<VS Code 설치 폴더>/Code.exe" render-csl.js ...
//
// items.json은 CSL-JSON 배열이다. Zotero의 Extra 칸은 CSL-JSON의 "note"로 넣는다.
// Zotero가 실제로 하는 일과 같다. sample-items.json에 국문/영문/번역서 등 예시가 있다.
// "language": "ko"인 아이템은 스타일의 <layout locale="ko">로 렌더링된다.

const fs = require('fs'), vm = require('vm');
const [cp, locDir, stylePath, itemsPath] = process.argv.slice(2);
if (!itemsPath) {
  console.error('usage: node render-csl.js <citeproc.js> <localeDir> <style.csl> <items.json>');
  process.exit(1);
}
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(cp, 'utf8') + '\nthis.CSL = CSL;', ctx);
const CSL = ctx.CSL;
const items = JSON.parse(fs.readFileSync(itemsPath, 'utf8'));
const byId = Object.fromEntries(items.map(i => [i.id, i]));
const localeFile = l => {
  const name = l === 'ko' ? 'ko-KR' : (l.length === 2 ? 'en-US' : l);
  const f = `${locDir}/locales-${name}.xml`;
  return fs.existsSync(f) ? f : `${locDir}/locales-en-US.xml`;
};
const sys = {
  retrieveLocale: l => fs.readFileSync(localeFile(l), 'utf8'),
  retrieveItem: id => JSON.parse(JSON.stringify(byId[id]))
};
const engine = new CSL.Engine(sys, fs.readFileSync(stylePath, 'utf8'), 'en-US');
engine.setOutputFormat('text');
engine.updateItems(items.map(i => i.id));
console.log('--- citations');
for (const i of items) console.log(i.id.padEnd(10), engine.makeCitationCluster([{ id: i.id }]));
console.log('--- bibliography');
for (const e of engine.makeBibliography()[1]) console.log(e.trim());
