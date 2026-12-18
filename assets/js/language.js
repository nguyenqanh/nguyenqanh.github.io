(() => {
  const {root, page} = document.currentScript.dataset;
  const key = 'site.language';
  const pairs = ['/', '/cv/', '/publications/'];
  const isJa = page.startsWith('/ja/');
  const canonical = isJa ? page.slice(3) : page;
  const paired = pairs.includes(canonical);
  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  const lang = ['en', 'ja'].includes(requested) ? requested :
    (isJa || saved === 'ja' ? 'ja' : 'en');
  function remember(value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  function navigate(value) {
    remember(value);
    if (paired) {
      url.pathname = root.slice(0, -1) + (value === 'ja' ? '/ja' : '') + canonical;
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', value);
    }
    location.replace(url.href);
  }
  if (paired && isJa !== (lang === 'ja')) {
    navigate(lang);
    return;
  }
  remember(lang);
  document.documentElement.lang = lang;
  // Listen before the deferred theme bundle has finished loading.
  document.addEventListener('change', event => {
    if (event.target.id === 'site-language') navigate(event.target.value);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      let preferred;
      try { preferred = localStorage.getItem(key); } catch {}
      if (preferred && preferred !== lang && ['en', 'ja'].includes(preferred)) {
        navigate(preferred);
        return;
      }
    }
    const menu = document.getElementById('site-language');
    if (menu) menu.value = lang;
  });
  document.addEventListener('DOMContentLoaded', () => {
    if (lang !== 'ja') return;
    for (const link of document.querySelectorAll('a[href]')) {
      let target;
      try { target = new URL(link.getAttribute('href'), location.href); } catch { continue; }
      if (target.origin !== location.origin || !target.pathname.startsWith(root)) continue;
      const path = target.pathname.slice(root.length - 1);
      if (pairs.includes(path)) {
        target.pathname = root.slice(0, -1) + '/ja' + path;
      } else if (!path.startsWith('/ja/') && path !== canonical &&
                 (path.endsWith('/') || path.startsWith('/publication/') || path.endsWith('.html'))) {
        target.searchParams.set('lang', 'ja');
      } else continue;
      link.href = target.href;
    }
    const translations = Object.assign({
      "About me": "自己紹介",
      "CV": "経歴",
      "Publications": "研究業績",
      "PhD Candidate": "博士後期課程",
      "Tokyo, Japan": "東京都",
      "TUAT": "東京農工大学",
      "Follow": "フォロー",
      "Follow:": "フォロー：",
      "Email": "メール",
      "Feed": "フィード",
      "toggle theme": "テーマを切り替える",
      "Published in": "掲載先：",
      "Download Paper": "論文をダウンロード",
      "Download Slides": "スライドをダウンロード",
      "Download Bibtex": "BibTeXをダウンロード",
      "Share on": "共有",
      "Share on:": "共有：",
      "Previous": "前へ",
      "Next": "次へ",
      "Published:": "公開日：",
      "Updated:": "更新日：",
      "Tags:": "タグ：",
      "Categories:": "カテゴリー：",
      "You May Also Enjoy": "関連記事",
      "Permalink": "固定リンク",
      "Read more": "続きを読む",
      "Page Not Found": "ページが見つかりません",
      "Sorry, but the page you were trying to view does not exist.": "お探しのページは存在しません。",
      "Posts by Collection": "コレクション別の記事",
      "Posts by Tags": "タグ別の記事",
      "Posts by Category": "カテゴリー別の記事",
      "Portfolio": "ポートフォリオ",
      "Talk map": "講演マップ",
      "Page not in menu": "メニューにないページ",
      "Page Archive": "ページ一覧",
      "Talks and presentations": "講演・発表",
      "Terms and Privacy Policy": "利用規約とプライバシーポリシー",
      "Blog posts": "ブログ記事",
      "Teaching": "教育活動",
      "Archive Layout with Content": "アーカイブレイアウトの例",
      "Download CV as PDF": "CVをPDFでダウンロード",
      "View Markdown CV": "Markdown版のCVを表示",
      "This map is generated from a Jupyter Notebook file in": "この地図は、Jupyter Notebookファイル",
      "which mines the location fields in the .md files in _talks/.": "を使って作成しています。",
      ", which mines the location fields in the .md files in _talks/.": "を用いて、_talks/ 内の .md ファイルから場所を抽出して作成しています。",
      "See a map of all the places I've given a talk!": "これまでの講演場所を地図で見る",
      "This is a page not in the menu. You can use markdown in this page.": "このページはメニューに表示されません。Markdownが使えます。",
      "Headings are cool": "見出しは便利です",
      "You can have many headings": "見出しは複数使えます",
      "Aren't headings cool?": "見出しは便利ですね",
      "Future Blog Post": "公開予定の記事",
      "This post will show up by default. To disable scheduling of future posts, edit": "この記事は初期設定で表示されます。予約投稿を無効にするには、",
      "and set": "を編集し、次のように設定します。",
      "Education": "学歴",
      "Work Experience": "職歴",
      "Skills": "スキル",
      "Awards": "受賞歴",
      "Languages": "使用言語",
      "Interests": "関心分野",
      "References": "推薦者",
      "Volunteer": "ボランティア",
      "Experience": "職歴",
      "On This Page": "目次",
      "Table of Contents": "目次",
      "This is a sample blog post. Lorem ipsum I can't remember the rest of lorem ipsum and don't have an internet connection right now. Testing testing testing this blog post. Blog posts are cool.": "これはブログのサンプル記事です。Lorem ipsumの続きが思い出せず、今はインターネットにも接続できません。記事の表示テストをしています。ブログは楽しいですね。",
      "publications": "研究業績",
      "Share on Twitter": "Twitterで共有",
      "Share on Facebook": "Facebookで共有",
      "Share on LinkedIn": "LinkedInで共有",
      "Share on Bluesky": "Blueskyで共有",
      "Share on X": "Xで共有",
      "Share on Mastodon": "Mastodonで共有",
      "Back to top": "先頭に戻る",
      "Direct Link": "直接リンク",
      "Website": "ウェブサイト",
      "Less than 1 minute read": "読了時間：1分未満",
      "less than 1 minute read": "読了時間：1分未満"
    }, window.siteExtraJapanese);
    function translate(s) {
      const label = s.trim().replace(/\s+/g, ' ').replace(/[’]/g, "'");
      if (Object.prototype.hasOwnProperty.call(translations, label)) {
        return s.replace(s.trim(), translations[label]);
      }
      return s.replace(/^([\s]*)Recommended citation:\s*/, '$1引用形式：')
        .replace(/^(\d+) minute read$/, '読了時間：$1分')
        .replace(/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d+), (\d{4})$/, (_, month, day, year) =>
          year + '年' + (new Date(month + ' 1, 2000').getMonth() + 1) + '月' + Number(day) + '日')
        .replace('Site last updated ', '最終更新日：')
        .replace('Powered by', '使用ツール：').replace('a fork of', 'ベーステーマ：')
        .replace(/^Blog Post number (\d+)$/, 'ブログ記事 $1');
    }
    const publication = page.startsWith('/publication/');
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement || node.parentElement.closest('script,style,pre,code,select,svg,math,textarea,.archive__item-title a[href*="/publication/"],.archive__item-excerpt i,.page__content i')) continue;
      if (publication && node.parentElement.closest('.page__title, .page__date, .page__content i, .page__content span')) continue;
      const result = translate(node.data);
      if (result !== node.data) node.data = result;
    }
    if (!publication) document.title = document.title.split(' - ').map(translate).join(' - ');
    for (const el of document.querySelectorAll('[title]')) {
      if (!el.pathname?.includes('/publication/')) el.title = translate(el.title);
    }
  });
})();
