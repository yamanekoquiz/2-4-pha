// ここに並べたファイルが順番に読み込まれる。
// 資料を足すとき：data フォルダにファイルを置いて、この一覧に1行足すだけ。
//
//  演習問題のファイル … QB.add('科目', [ {id,u,src,q,ch,a,x}, ... ])
//  過去問のファイル   … QB.exam('科目', {id,year,title,date,qs:[ {n,u,q,ch,a,x}, ... ]})
//  科目：pha 薬理学2 ／ bio 生物有機化学2 ／ ana 分析物理化学5 ／ pk 薬物動態学1
QB.files = [
  // 演習問題
  'pha.js',
  'bio.js',
  'ana.js',
  'pk.js',
  'pha-lec2.js',     // 薬理学2 第2回（血液）
  'bio-1211.js',     // 生物有機化学2 12/11（生体内で機能する小分子）
  'ana-lec34.js',    // 分析物理化学5 第3回（免疫）・第4回（ドライケミストリー・電気泳動）
  // 授業回ページ（学習ポイント・過去問との対応）
  'lectures.js',
  // 過去問
  'pha-past-2025.js',
  'pha-past-2024.js',
  'pha-past-2023.js',
  'pha-past-2022.js',
  'pha-past-2021.js',
];
