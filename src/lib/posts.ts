import {
  getOfferAnnualValueAmount,
  getPrimaryOfferForPost,
} from "@/lib/offers";

export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  articleType: "入口記事" | "比較記事" | "申込前記事";
  moneyTopic:
    | "支払い導線"
    | "通信費"
    | "電力・ガス"
    | "クレジットカード"
    | "投資"
    | "サブスク";
  refreshCycleDays: number;
};

export type PostAction = {
  label: string;
  href: string;
  description: string;
  providerName?: string;
  external?: boolean;
  affiliate?: boolean;
};

const studentCreditCardContent = `
<p><strong>「大学生になったけど、クレジットカードってどれがいいの？」</strong></p>
<p>結論から言うと、大学生が最初に持つべきクレジットカードは以下の3枚だ。</p>
<p>この記事では、固定費をクレカ払いにして節約したい大学生に向けて、本当におすすめできるカードだけを3枚に厳選して紹介する。</p>

<h2 id="osusume3">結論：大学生はこの3枚から選べばOK</h2>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>カード名</th>
        <th>年会費</th>
        <th>還元率</th>
        <th>特徴</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>三井住友カード（NL）</strong></td>
        <td>永年無料</td>
        <td>0.5〜7%</td>
        <td>コンビニ・飲食店で最大7%還元</td>
      </tr>
      <tr>
        <td><strong>エポスカード</strong></td>
        <td>永年無料</td>
        <td>0.5%</td>
        <td>海外旅行保険が自動付帯</td>
      </tr>
      <tr>
        <td><strong>三井ショッピングパークカード</strong></td>
        <td>永年無料</td>
        <td>0.5〜1%</td>
        <td>ららぽーと等で常時2倍</td>
      </tr>
    </tbody>
  </table>
</div>
<p>3枚とも年会費が永年無料。大学生でも維持コストゼロで持てる。迷ったらまず三井住友カード（NL）を作っておけば間違いない。</p>

<div class="my-8 flex flex-col md:flex-row gap-4 items-center justify-center">
  <div class="flex-1 w-full bg-white dark:bg-[rgba(255,255,255,0.03)] border border-[var(--ink-border)] rounded-2xl p-5 text-center relative overflow-hidden group">
    <div class="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
    <div class="text-[var(--accent)] mb-3 relative">
      <svg class="w-8 h-8 mx-auto stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
    </div>
    <div class="font-bold text-[var(--ink)] relative text-sm sm:text-base">1枚目: 三井住友(NL)</div>
    <div class="text-xs text-[var(--ink-muted)] mt-1.5 relative">迷ったらコレ<br/>コンビニで最大7%</div>
  </div>
  <div class="text-[var(--ink-muted)]/50 hidden md:block">
    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
  </div>
  <div class="text-[var(--ink-muted)]/50 md:hidden">
    <svg class="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
  </div>
  <div class="flex-1 w-full bg-white dark:bg-[rgba(255,255,255,0.03)] border border-[var(--ink-border)] rounded-2xl p-5 text-center relative overflow-hidden group">
    <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
    <div class="text-emerald-500 mb-3 relative">
      <svg class="w-8 h-8 mx-auto stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    </div>
    <div class="font-bold text-[var(--ink)] relative text-sm sm:text-base">2枚目: エポス</div>
    <div class="text-xs text-[var(--ink-muted)] mt-1.5 relative">海外旅行や<br/>マルイでの買い物に</div>
  </div>
  <div class="text-[var(--ink-muted)]/50 hidden md:block">
    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
  </div>
  <div class="text-[var(--ink-muted)]/50 md:hidden">
    <svg class="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
  </div>
  <div class="flex-1 w-full bg-white dark:bg-[rgba(255,255,255,0.03)] border border-[var(--ink-border)] rounded-2xl p-5 text-center relative overflow-hidden group">
    <div class="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
    <div class="text-blue-500 mb-3 relative">
      <svg class="w-8 h-8 mx-auto stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
    </div>
    <div class="font-bold text-[var(--ink)] relative text-sm sm:text-base">3枚目: 三井ショッピング</div>
    <div class="text-xs text-[var(--ink-muted)] mt-1.5 relative">ららぽーとなど<br/>大型モール特化</div>
  </div>
</div>

<h2>なぜ大学生はクレジットカードを持つべきか</h2>
<p>大学生のうちからクレジットカードを持つべき理由はシンプルだ。<strong>固定費をクレカ払いにするだけで、毎月ポイントが貯まるから。</strong></p>
<p>大学生が毎月払っている固定費を考えてみよう。</p>
<ul>
  <li>スマホ代（格安SIMでも月1,000〜3,000円）</li>
  <li>サブスク（Netflix、Spotify、Amazon Primeなど月500〜2,000円）</li>
  <li>Amazonや楽天での買い物（月3,000〜5,000円）</li>
  <li>光熱費（一人暮らしなら月5,000〜10,000円）</li>
</ul>
<p>ざっくり計算しても、毎月1〜2万円はクレカ払いにできる。還元率0.5%でも年間600〜1,200円分のポイントが貯まる。コンビニ利用で7%還元なら、さらに加速する。</p>
<p>しかもクレカ払いにすれば、<strong>支払い管理がアプリ1つで完結する。</strong>口座振替だとどこにいくら払ったか分からなくなるが、クレカなら明細で全部見える。</p>

<h2>大学生おすすめクレカ① 三井住友カード（NL）</h2>
<p>大学生に一番おすすめなのが<strong>三井住友カード（NL）</strong>だ。NLは「ナンバーレス」の略で、カード番号が券面に記載されていないセキュリティの高いカード。</p>
<h3>メリット</h3>
<ul>
  <li><strong>年会費が永年無料</strong>：学生でも維持コストゼロ</li>
  <li><strong>対象のコンビニ・飲食店でスマホのタッチ決済すると最大7%還元</strong>：セブン、ローソン、マクドナルド、サイゼリヤなど大学生がよく使う店舗が対象</li>
  <li><strong>最短10秒でカード番号が発行される</strong>：申込後すぐにネットショッピングで使える</li>
  <li><strong>アプリで利用明細がすぐに確認できる</strong>：Vpassアプリで家計管理が簡単</li>
</ul>
<h3>向いている人</h3>
<ul>
  <li>コンビニをよく使う人</li>
  <li>マクドナルドやサイゼリヤで外食する人</li>
  <li>スマホ決済（Apple Pay / Google Pay）を使いたい人</li>
  <li>とりあえず1枚目のクレカが欲しい人</li>
</ul>
<p>迷ったらこの1枚で間違いない。大学生の日常生活で最もポイントが貯まりやすいカードだ。</p>
<p>＞＞<a href="https://www.smbc-card.com/nyukai/card/numberless.jsp" target="_blank" rel="noopener noreferrer">三井住友カード（NL）の公式サイトはこちら</a></p>

<h2>大学生おすすめクレカ② エポスカード</h2>
<p>2枚目におすすめなのが<strong>エポスカード</strong>だ。年会費無料で海外旅行保険が自動付帯する数少ないカード。</p>
<h3>メリット</h3>
<ul>
  <li><strong>年会費が永年無料</strong>：持っているだけでコストゼロ</li>
  <li><strong>海外旅行保険が自動付帯</strong>：卒業旅行や留学で海外に行くなら必携</li>
  <li><strong>全国10,000以上の店舗で割引・優待</strong>：カラオケ、映画、飲食店などの割引が使える</li>
  <li><strong>ネットからの入会で2,000エポスポイントもらえる</strong>：実質2,000円分のポイントゲット</li>
  <li><strong>即日発行OK</strong>：マルイ店舗で最短当日受け取り可能</li>
</ul>
<h3>向いている人</h3>
<ul>
  <li>卒業旅行や留学で海外に行く予定がある人</li>
  <li>カラオケや映画などの遊びに使う人</li>
  <li>とりあえず年会費無料で保険付きのカードが欲しい人</li>
</ul>
<p>海外旅行保険が自動付帯するカードは年々減っている。大学生のうちに1枚持っておくと安心だ。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K3+BMJR1U+38L8+BXQOH" target="_blank" rel="noopener noreferrer nofollow sponsored">エポスカードの公式サイトはこちら</a></p>

<h2>大学生おすすめクレカ③ 三井ショッピングパークカード</h2>
<p>3枚目は<strong>三井ショッピングパークカード《セゾン》</strong>だ。ららぽーとやラゾーナ川崎など三井ショッピングパーク系列の施設でポイントが2倍になる。</p>
<h3>メリット</h3>
<ul>
  <li><strong>年会費が永年無料</strong>：学生でも安心</li>
  <li><strong>三井ショッピングパーク系列で常時ポイント2倍</strong>：ららぽーと、ラゾーナ川崎、ダイバーシティ東京などが対象</li>
  <li><strong>永久不滅ポイントも同時に貯まる</strong>：セゾンカードの永久不滅ポイントが有効期限なしで貯まる</li>
  <li><strong>ETCカードも年会費無料</strong>：車を使う大学生にもメリットあり</li>
</ul>
<h3>向いている人</h3>
<ul>
  <li>ららぽーとやアウトレットで買い物する人</li>
  <li>洋服や靴をショッピングモールで買う人</li>
  <li>ポイントの有効期限を気にしたくない人</li>
</ul>
<p>ショッピングモールで買い物する機会がある大学生なら、持っておいて損はないカードだ。</p>
<p>＞＞<a href="https://www.saisoncard.co.jp/lineup/ca150.html" target="_blank" rel="noopener noreferrer">三井ショッピングパークカードの公式サイトはこちら</a></p>

<h2>大学生のクレカ選びで失敗するパターン</h2>
<p>大学生がクレカ選びで失敗する典型パターンは以下の3つだ。</p>
<p><strong>① 年会費がかかるカードを選んでしまう</strong><br>ゴールドカードやプラチナカードに憧れる気持ちはわかる。でも大学生のうちは年会費無料のカードで十分だ。今回紹介した3枚はすべて年会費永年無料なので安心してほしい。</p>
<p><strong>② カードを作りすぎる</strong><br>入会キャンペーンに釣られて5枚も6枚も作ると、管理が大変になる。最初は1〜2枚で十分。メインカード1枚＋サブカード1枚くらいがちょうどいい。</p>
<p><strong>③ リボ払いに設定してしまう</strong><br>これが一番危険。リボ払いは手数料が年15%前後かかる。知らないうちにリボ払い設定になっていたというケースもある。カードが届いたら必ず「1回払い」になっているか確認しよう。</p>

<h2>固定費はクレカ払いにまとめろ</h2>
<p>大学生がクレカを持つ最大のメリットは<strong>「固定費をまとめて管理できる」</strong>ことだ。</p>
<p>具体的に言うと、以下の支払いを全部クレカに切り替える。</p>
<ul>
  <li>スマホ代（ahamo、UQモバイル、楽天モバイルなど）</li>
  <li>サブスク（Netflix、Spotify、Amazon Prime、YouTube Premium）</li>
  <li>Amazon・楽天での買い物</li>
  <li>光熱費・水道代（一人暮らしの場合）</li>
  <li>通学定期券（Suica / PASMOへのチャージ）</li>
</ul>
<p>これだけで毎月1〜2万円分の支払いがクレカ経由になる。年間で12〜24万円。還元率0.5%でも600〜1,200円分のポイントが自動的に貯まる。コンビニで7%還元の三井住友カード（NL）を使えば、さらにお得だ。</p>
<p>口座振替やコンビニ払いではポイントは1円も付かない。同じお金を払うなら、クレカ払いにしてポイントをもらった方が賢い。</p>

<h2>まとめ</h2>
<p>大学生におすすめのクレジットカードは以下の3枚だ。</p>
<ol>
  <li><strong>三井住友カード（NL）</strong>：コンビニ・飲食店で最大7%還元。迷ったらコレ</li>
  <li><strong>エポスカード</strong>：海外旅行保険が自動付帯。卒業旅行前に必携</li>
  <li><strong>三井ショッピングパークカード</strong>：ららぽーと常時2倍。ショッピングモール派はコレ</li>
</ol>
<p>3枚とも年会費永年無料なので、大学生でもリスクゼロで持てる。「とりあえず1枚」なら三井住友カード（NL）を選んでおけば間違いない。</p>
<p>大学生のうちから固定費をクレカ払いにまとめて、ポイントを貯める習慣をつけよう。社会人になったとき、この習慣が確実に活きてくる。</p>
<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">カードを1枚に決める前に、申し込み時の失敗パターンだけ先に潰しておく。</p>
  <a href="/posts/credit-card-check-before-apply" class="copy-link-button">クレカ申込前チェックを見る</a>
</div>
`;

const fixedCostCardContent = `
<div class="copy-callout">
  <p>毎月きっちり引き落とされる固定費、ちゃんと「管理」できてますか？<br>
  口座から何となく消えていく支払い、いくら払っているか即答できますか？正直に言う。<strong>口座振替のまま放置しているのは、損している。</strong><br>
  クレカ1枚にまとめるだけで、何もしなくても毎年ポイントがザクザク貯まり、家計管理まで楽になる。今すぐやるべき「仕組みの話」をします。</p>
</div>

<h2>口座振替で払い続けるのは正直ナシ</h2>
<p>スマホ代、サブスク、光回線、ジム、電気代。毎月かかる「固定費」って、気づいたら何となく引き落とされてますよね。でも、<strong>口座振替って実は超デメリットだらけ</strong>なんです。</p>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Demerit / 口座振替のデメリット</p>
  <ul class="copy-feature-list">
    <li><strong>ポイントが1円も貯まらない</strong>。支払うだけで何も返ってこない完全な「タダ払い」</li>
    <li><strong>いくら払っているか把握しにくい</strong>。銀行明細を見ても何の引き落としか分かりにくい</li>
    <li><strong>家計簿アプリとの連携が弱い</strong>。カテゴリ分類や自動集計の精度が落ちる</li>
  </ul>
</div>
<p>つまり、<strong>「払っているのに何も得していない」状態</strong>が毎月続いているわけです。これ、地味にデカい損失。</p>

<h2>クレカ払いに変えるだけで3つ得する</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Merit / クレジットカード払いのメリット</p>
  <ul class="copy-feature-list">
    <li><strong>ポイント還元がもらえる</strong>。支払い額に応じてポイントが自動で貯まる。何もしなくていい</li>
    <li><strong>支払いが一元管理できる</strong>。カード明細1本で「今月いくら固定費に使ったか」が一目瞭然</li>
    <li><strong>家計簿アプリと自動連携</strong>。マネーフォワードやZaimと連携すれば支出の自動カテゴリ分類が完璧になる</li>
  </ul>
</div>
<p>特に家計簿アプリとの相性は最高で、クレカ払いにまとめるだけで<strong>「お金の見える化」が自動で完成</strong>します。手入力ゼロ、管理ゼロ。</p>

<div class="copy-stat-card">
  <div class="copy-stat-label">Point Simulation</div>
  <p class="copy-stat-copy">月5万円の固定費 × 還元率1% × 12ヶ月</p>
  <p class="copy-stat-value">6,000 <span>円 / 年</span></p>
  <p class="copy-stat-note">還元率1.5%なら年9,000円 ／ 2%なら12,000円以上</p>
</div>
<p>「たった6,000円でしょ」と思ったあなた、甘い。<strong>5年間で3万円、10年間で6万円</strong>の差が生まれます。完全に勝ち確な話です。</p>

<div class="my-8 space-y-5 p-6 bg-[rgba(0,0,0,0.02)] dark:bg-[rgba(255,255,255,0.02)] rounded-[1.5rem] border border-[var(--ink-border)]">
  <div class="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider mb-2">Point Growth (月5万 × 1%)</div>
  
  <div class="flex flex-col gap-2">
    <div class="flex items-center gap-4 text-sm">
      <div class="w-16 font-bold text-[var(--ink)] shrink-0">1年後</div>
      <div class="relative flex-1 bg-[rgba(0,0,0,0.05)] dark:bg-[rgba(255,255,255,0.05)] rounded-full h-3 overflow-hidden">
        <div class="absolute top-0 left-0 bottom-0 bg-[var(--accent)] rounded-full w-[10%] opacity-60"></div>
      </div>
      <div class="w-16 text-right font-bold text-[var(--ink-muted)]">6,000 pt</div>
    </div>
    
    <div class="flex items-center gap-4 text-sm mt-2">
      <div class="w-16 font-bold text-[var(--ink)] shrink-0">5年後</div>
      <div class="relative flex-1 bg-[rgba(0,0,0,0.05)] dark:bg-[rgba(255,255,255,0.05)] rounded-full h-3 overflow-hidden">
        <div class="absolute top-0 left-0 bottom-0 bg-[var(--accent)] rounded-full w-[50%] opacity-80"></div>
      </div>
      <div class="w-16 text-right font-bold text-[var(--ink-muted)]">30,000 pt</div>
    </div>

    <div class="flex items-center gap-4 text-sm mt-2">
      <div class="w-16 font-bold text-[var(--ink)] shrink-0">10年後</div>
      <div class="relative flex-1 bg-[rgba(0,0,0,0.05)] dark:bg-[rgba(255,255,255,0.05)] rounded-full h-4 overflow-hidden shadow-inner">
        <div class="absolute inset-0 bg-gradient-to-r from-[var(--accent)] to-orange-500 rounded-full w-[100%]"></div>
      </div>
      <div class="w-16 text-right font-bold text-orange-500">60,000 pt</div>
    </div>
  </div>
</div>

<h2>クレカ払いにすべき固定費リスト</h2>
<p>以下の固定費は、ほぼすべてクレジットカード払いに変更できます。</p>
<div class="copy-icon-grid">
  <div class="copy-icon-card">
    <span class="copy-icon">📱</span>
    <span class="copy-icon-label">スマホ料金</span>
  </div>
  <div class="copy-icon-card">
    <span class="copy-icon">🎬</span>
    <span class="copy-icon-label">サブスク</span>
  </div>
  <div class="copy-icon-card">
    <span class="copy-icon">🌐</span>
    <span class="copy-icon-label">光回線</span>
  </div>
  <div class="copy-icon-card">
    <span class="copy-icon">💪</span>
    <span class="copy-icon-label">ジム会費</span>
  </div>
  <div class="copy-icon-card">
    <span class="copy-icon">⚡</span>
    <span class="copy-icon-label">電気代</span>
  </div>
  <div class="copy-icon-card">
    <span class="copy-icon">🎵</span>
    <span class="copy-icon-label">音楽サービス</span>
  </div>
</div>
<p>これらを全部クレカ払いに変えると、<strong>毎月の支払いがカード明細1本に集約</strong>されます。電力会社やジムはクレカ払い不可な場合もあるので、マイページから「支払い方法」を確認してみてください。変更自体は5分もあれば終わります。</p>

<h2>節約は「削る」より「仕組みを変える」が正解</h2>
<p>節約って聞くと「好きなものを諦める」みたいなイメージありませんか？でも、<strong>固定費の節約で一番コスパが良いのは「仕組みを変えること」</strong>です。</p>
<p>口座振替をクレカ払いに変えても、払う金額は同じ。生活レベルは何も落とさなくていい。それでも<strong>年間数千円から数万円分のポイントが勝手に貯まる</strong>。こういう「やるだけでずっと得する仕組み」を先に整えるのが、20代の固定費戦略の正解です。</p>

<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary / まとめ</p>
  <ul class="copy-summary-list">
    <li>口座振替はポイントゼロ＋管理しにくい。今すぐやめる理由がある</li>
    <li>クレカ払いにまとめるだけでポイント還元・支払い管理・家計簿連携の3得</li>
    <li>月5万円の固定費なら還元率1%で年6,000円、5年間で3万円以上の差</li>
    <li>固定費は「削る」より「仕組みを変える」のが圧倒的に賢い</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">で、どのクレカが一番おトクなの？<br>大学生向けに3枚を本気で比較しました。</p>
  <a href="/posts/daigakusei-credit-card-3sen" class="copy-link-button">大学生におすすめのクレジットカード3選を見る</a>
</div>
`;

const communicationEntryContent = `
<div class="copy-callout">
  <p>通信費って、気づいたら毎月かなり持っていかれます。<br>
  スマホ代、自宅ネット代、通話オプション。どれも「そのままでいいか」と放置しやすい。でも、<strong>通信費は固定費の中でも一番見直しやすく、生活レベルを落とさずに軽くしやすい</strong>。まずはここから手をつけるのが正解です。</p>
</div>

<h2>結論：通信費は「スマホ」から見直して、そのあと自宅ネットを見る</h2>
<p>順番が重要だ。いきなり全部見直そうとすると面倒になる。まずは毎月の請求が分かりやすいスマホ代から着手し、そのあと必要なら自宅ネット代に進む。これが一番失敗しにくい。</p>

<div class="my-8 flex p-6 rounded-[2rem] border border-[var(--ink-border)] bg-gradient-to-br from-[var(--surface-color,white)] to-[rgba(0,0,0,0.02)] dark:to-[rgba(255,255,255,0.02)]">
  <div class="flex-1 flex flex-col items-center relative text-center">
    <div class="w-12 h-12 rounded-full bg-[var(--accent)] text-white flex items-center justify-center font-bold text-lg mb-3 shadow-md shadow-[var(--accent)]/20 z-10">1</div>
    <div class="text-sm font-bold text-[var(--ink)]">スマホ代</div>
    <div class="text-xs text-[var(--ink-muted)] mt-1 max-w-[120px]">格安SIMへ移行<br/>(DTI / BB.excite)</div>
  </div>
  
  <div class="flex-1 flex items-center justify-center -mx-4 opacity-30 mt-6 relative z-0">
    <div class="w-full h-[2px] bg-[var(--ink)]"></div>
    <div class="absolute right-0 w-3 h-3 border-t-2 border-r-2 border-[var(--ink)] transform rotate-45 -mt-[1px]"></div>
  </div>
  
  <div class="flex-1 flex flex-col items-center relative text-center">
    <div class="w-12 h-12 rounded-full bg-[var(--ink-surface)] border-2 border-[var(--ink-border)] text-[var(--ink-muted)] flex items-center justify-center font-bold text-lg mb-3 z-10 bg-white dark:bg-[#111]">2</div>
    <div class="text-sm font-bold text-[var(--ink)]">自宅ネット代</div>
    <div class="text-xs text-[var(--ink-muted)] mt-1 max-w-[120px]">WiMAX / 光回線<br/>(BIGLOBE / Fon)</div>
  </div>
</div>

<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">First Order</p>
  <ul class="copy-feature-list">
    <li><strong>1番目はスマホ代</strong>。格安SIMに変えるだけで月額差が出やすい</li>
    <li><strong>2番目は自宅ネット代</strong>。一人暮らしなら工事あり・なしの判断でかなり変わる</li>
    <li><strong>通話オプションや無駄な容量を最後に削る</strong>。細部はそのあとでいい</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Communication Cost</div>
  <p class="copy-stat-copy">スマホ代 + 自宅ネット代は家計の固定費でかなり重い</p>
  <p class="copy-stat-value">月 5,000〜10,000 <span>円差もある</span></p>
  <p class="copy-stat-note">一度見直せば、その差は毎月自動で続く</p>
</div>

<h2>通信費が重い人のよくある状態</h2>
<p>20代や一人暮らしで通信費が高止まりしている人は、だいたい次のどれかに当てはまる。</p>
<ul>
  <li>大手キャリアを何年もそのまま使っている</li>
  <li>自宅Wi-Fiがあるのに大容量プランを契約している</li>
  <li>逆に家のネットが高いのに、工事なし回線を比較していない</li>
  <li>通話オプションや保証オプションを惰性で付けている</li>
</ul>
<p>要するに、<strong>いまの生活に対して通信プランが過剰</strong>になっている。固定費はこのズレを直すだけで下がる。</p>

<h2>最初に見るべきは格安SIM</h2>
<p>スマホ代は、見直しのハードルが低いわりに効果が出やすい。特に自宅Wi-Fi中心の人は、毎月の通信量を見直すだけでかなり軽くなる。</p>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Why SIM First</p>
  <ul class="copy-feature-list">
    <li><strong>月額差が分かりやすい</strong>。請求がそのまま下がる</li>
    <li><strong>比較対象が絞りやすい</strong>。大容量か小容量かで候補が大きく変わる</li>
    <li><strong>通信費全体の基準になる</strong>。スマホ代が下がると、次に家のネットを見るべきか判断しやすい</li>
  </ul>
</div>
<p>まずは「安いかどうか」ではなく、<strong>自分の使い方に合うか</strong>で格安SIMを選ぶべきだ。</p>

<h2>その次に、自宅ネット代を見る</h2>
<p>一人暮らしなら、自宅ネット代も意外と重い。しかも「工事ありの光回線」と「工事なしのホームルーターやWiMAX」で正解が分かれる。だからスマホ代の次にここを見ると効率がいい。</p>
<p>引っ越し予定があるか、在宅時間が長いか、動画視聴や仕事で安定回線が要るか。この条件で判断すれば迷いにくい。</p>

<h2>通信費見直しの進め方はこの順番でいい</h2>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>順番</th>
        <th>やること</th>
        <th>目的</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1</strong></td>
        <td>直近3ヶ月の通信量を確認する</td>
        <td>過剰プランを見抜く</td>
      </tr>
      <tr>
        <td><strong>2</strong></td>
        <td>格安SIMを2択くらいに絞る</td>
        <td>スマホ代を先に下げる</td>
      </tr>
      <tr>
        <td><strong>3</strong></td>
        <td>自宅ネットが必要かを判断する</td>
        <td>通信費全体を最適化する</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>通信費は固定費の中でも最初に見直す価値が高い</li>
    <li>順番は「スマホ代」→「自宅ネット代」で進めるのがシンプル</li>
    <li>まずは使い方に合う格安SIMを選ぶところから始めればいい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">スマホ代を下げるなら、次はDTI SIMとBB.exciteモバイルの違いを見て候補を絞る。</p>
  <a href="/posts/kakuyasu-sim-dti-bbexcite-guide" class="copy-link-button">格安SIMの比較記事を見る</a>
</div>
`;

const budgetSimComparisonContent = `
<div class="copy-callout">
  <p>スマホ代、まだ大手キャリアのままですか？<br>
  毎月7,000円前後を何となく払い続けているなら、かなり重い。<strong>固定費は一度見直せば、来月以降ずっと効く</strong>。このページでは、月額を下げやすい <strong>DTI SIM</strong> と <strong>BB.exciteモバイル</strong> を中心に、20代でも失敗しにくい切り替え方を整理します。</p>
</div>

<h2>結論：まずは「使い方」で選べばいい</h2>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>サービス名</th>
        <th>向いている人</th>
        <th>強み</th>
        <th>弱み</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>DTI SIM</strong></td>
        <td>料金をシンプルに下げたい人</td>
        <td>月額を抑えやすく、固定費削減の効果が見えやすい</td>
        <td>大容量を毎月使う人には物足りない場合がある</td>
      </tr>
      <tr>
        <td><strong>BB.exciteモバイル</strong></td>
        <td>使う月と使わない月の差が大きい人</td>
        <td>従量制や段階制と相性がよく、ムダ払いを減らしやすい</td>
        <td>料金体系を雑に選ぶと安さを活かしづらい</td>
      </tr>
    </tbody>
  </table>
</div>
<p>スマホ代の節約で大事なのは、最安値を当てることではない。<strong>「毎月どのくらい使うか」に対して、払いすぎない料金体系を選ぶこと</strong>だ。これが一番ブレにくい。</p>

<div class="my-8 grid grid-cols-1 md:grid-cols-2 gap-4">
  <div class="p-6 rounded-2xl border border-[var(--ink-border)] relative overflow-hidden group">
    <div class="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition duration-300"></div>
    <div class="flex items-center gap-3 mb-4">
      <div class="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
        <svg class="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
      </div>
      <div>
        <div class="font-bold text-[var(--ink)]">DTI SIM</div>
        <div class="text-xs text-[var(--ink-muted)]">シンプルに下げたい派</div>
      </div>
    </div>
    <div class="space-y-2">
      <div class="h-2 bg-blue-500/20 rounded-full overflow-hidden w-full"><div class="h-full bg-blue-500 w-[80%] rounded-full"></div></div>
      <p class="text-[11px] text-[var(--ink-muted)] text-right">月額の見通しの立てやすさ</p>
    </div>
  </div>

  <div class="p-6 rounded-2xl border border-[var(--ink-border)] relative overflow-hidden group">
    <div class="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition duration-300"></div>
    <div class="flex items-center gap-3 mb-4">
      <div class="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
        <svg class="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
      </div>
      <div>
        <div class="font-bold text-[var(--ink)]">BB.exciteモバイル</div>
        <div class="text-xs text-[var(--ink-muted)]">ムラがある・柔軟派</div>
      </div>
    </div>
    <div class="space-y-2">
      <div class="flex h-2 gap-1 w-full">
        <div class="h-full bg-orange-500/30 rounded-full w-[20%]"></div>
        <div class="h-full bg-orange-500/60 rounded-full w-[40%]"></div>
        <div class="h-full bg-orange-500 rounded-full w-[100%]"></div>
      </div>
      <p class="text-[11px] text-[var(--ink-muted)] text-right">使った分だけの柔軟な段階制</p>
    </div>
  </div>
</div>

<h2>スマホ代は、削りやすい固定費の代表</h2>
<p>家賃や税金と違って、スマホ代は手続きひとつで下げやすい。しかも生活水準を落としにくい。だから固定費見直しの最初の一手として優秀だ。</p>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Why It Works</p>
  <ul class="copy-feature-list">
    <li><strong>一度切り替えると毎月自動で安くなる</strong>。努力や根性が不要</li>
    <li><strong>通信品質は使い方次第で十分</strong>。SNS・動画・地図中心なら過剰スペックを持たなくていい</li>
    <li><strong>節約額がそのまま可視化される</strong>。請求額の差がはっきり出る</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Cost Down</div>
  <p class="copy-stat-copy">大手キャリア月7,000円 → 格安SIM月2,000円台</p>
  <p class="copy-stat-value">約 48,000 <span>円 / 年</span></p>
  <p class="copy-stat-note">月4,000円下がれば、1年でかなり大きい</p>
</div>

<h2>DTI SIMが向いている人</h2>
<p><strong>DTI SIM</strong> は、とにかく「固定費を素直に下げたい」人向けだ。複雑な条件で悩むより、通信費をまず軽くしたいなら選びやすい。</p>
<h3>メリット</h3>
<ul>
  <li>月額の見通しが立てやすい</li>
  <li>スマホ代を下げる目的に直結しやすい</li>
  <li>サブ回線ではなくメイン回線として検討しやすい</li>
</ul>
<p>「動画を延々見るわけではない」「外ではSNSや検索が中心」なら、まず候補に入れていい。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3KLNG2+1QFI+2Z68LU" target="_blank" rel="noopener noreferrer nofollow sponsored">DTI SIMの詳細を見る</a></p>

<h2>BB.exciteモバイルが向いている人</h2>
<p><strong>BB.exciteモバイル</strong> は、月によってデータ使用量がブレやすい人と相性がいい。自宅Wi-Fi中心で、外ではそこまで使わないならハマりやすい。</p>
<h3>メリット</h3>
<ul>
  <li>使い方に合わせてムダの少ない料金設計を選びやすい</li>
  <li>「今月あまり使わなかったのに高い」を避けやすい</li>
  <li>自宅回線と組み合わせて通信費を圧縮しやすい</li>
</ul>
<p>毎月の利用量が一定でない人ほど、こういう柔軟な料金設計が効く。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3MDY9E+7JY+2BCWEQ" target="_blank" rel="noopener noreferrer nofollow sponsored">BB.exciteモバイルの詳細を見る</a></p>

<h2>切り替え前に確認しておくこと</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Check List</p>
  <ul class="copy-feature-list">
    <li><strong>毎月のデータ使用量</strong>。キャリアアプリで直近3ヶ月を見る</li>
    <li><strong>通話頻度</strong>。電話が多いなら通話オプションも含めて考える</li>
    <li><strong>自宅Wi-Fiの有無</strong>。家で使える回線があるならスマホは小容量で足りる</li>
  </ul>
</div>
<p>この3点だけ確認すれば、格安SIM選びで大きく外すことは少ない。逆にここを見ずに契約すると、「思ったより遅い」「容量が足りない」と感じやすい。</p>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>スマホ代は、生活レベルを落とさずに削りやすい固定費</li>
    <li>料金の安さだけでなく、自分の使い方に合うかで選ぶのが正解</li>
    <li>シンプルに下げたいならDTI SIM、使用量がブレるならBB.exciteモバイルが候補</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">スマホ代だけでなく、自宅ネット代も見直すと固定費はさらに軽くなる。</p>
  <a href="/posts/hitori-gurashi-net-hikaku" class="copy-link-button">一人暮らしのネット回線比較を見る</a>
</div>
`;

const homeInternetContent = `
<div class="copy-callout">
  <p>一人暮らしのネット代、何となく契約していませんか？<br>
  速さだけで選ぶと、月額が重くなりやすい。逆に安さだけで選ぶと、在宅や動画視聴でストレスが出る。<strong>重要なのは、自分の部屋と使い方に対して過不足のない回線を選ぶこと</strong>です。ここでは <strong>BIGLOBE WiMAX +5G</strong>、<strong>Fon光</strong>、<strong>eo光</strong> をどう使い分けるかを整理します。</p>
</div>

<h2>結論：工事したくないならWiMAX、長く住むなら光回線</h2>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>サービス</th>
        <th>向いている人</th>
        <th>特徴</th>
        <th>おすすめ度</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>BIGLOBE WiMAX +5G</strong></td>
        <td>すぐ使いたい / 工事が面倒</td>
        <td>工事なしで始めやすく、引っ越しにも比較的対応しやすい</td>
        <td>短中期の一人暮らし向け</td>
      </tr>
      <tr>
        <td><strong>Fon光</strong></td>
        <td>光回線を手頃に使いたい</td>
        <td>自宅回線を安定させつつ、月額とのバランスを取りやすい</td>
        <td>首都圏での選択肢</td>
      </tr>
      <tr>
        <td><strong>eo光</strong></td>
        <td>関西で長く住む予定</td>
        <td>高額案件でもあり、通信費見直しのインパクトが大きい</td>
        <td>関西圏なら優先候補</td>
      </tr>
    </tbody>
  </table>
</div>
<p>引っ越し予定があるなら、固定回線の工事コストや撤去の手間まで含めて考えるべきだ。だから、一人暮らしの回線選びは「速度」だけでは決まらない。</p>

<div class="my-8 p-6 rounded-[2rem] border border-[var(--ink-border)] bg-[rgba(255,255,255,0.4)] dark:bg-[rgba(255,255,255,0.04)]">
  <div class="text-center mb-6">
    <div class="text-base font-extrabold tracking-[0.01em] text-[var(--ink)] sm:text-lg">工事待ち・手間 をなくしたい？</div>
  </div>
  
  <div class="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 relative z-10">
    <div class="flex flex-col items-center">
      <div class="px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 text-sm font-extrabold mb-3 shadow-sm border border-blue-200 dark:border-blue-800">Yes (早く使いたい)</div>
      <div class="w-[2px] h-6 bg-blue-200 dark:bg-blue-800 mb-2"></div>
      <div class="px-5 py-3 rounded-2xl bg-white/95 dark:bg-[#151515] border border-blue-300 dark:border-blue-800 text-base font-extrabold shadow-sm whitespace-nowrap text-[var(--ink)]">
        BIGLOBE WiMAX +5G
      </div>
      <div class="mt-2 text-xs font-semibold tracking-[0.01em] text-[var(--ink-soft)]">コンセントに挿すだけ</div>
    </div>
    
    <div class="flex flex-col items-center mt-6 md:mt-0">
      <div class="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 text-sm font-extrabold mb-3 shadow-sm border border-emerald-200 dark:border-emerald-800">No (安定性を重視・長く住む)</div>
      <div class="w-[2px] h-6 bg-emerald-200 dark:bg-emerald-800 mb-2"></div>
      <div class="flex gap-3">
        <div class="px-4 py-3 rounded-2xl bg-white/95 dark:bg-[#151515] border border-emerald-300 dark:border-emerald-800 text-base font-extrabold shadow-sm flex flex-col items-center text-[var(--ink)]">
          <span>Fon光</span>
          <span class="mt-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100">首都圏など</span>
        </div>
        <div class="px-4 py-3 rounded-2xl bg-white/95 dark:bg-[#151515] border border-emerald-300 dark:border-emerald-800 text-base font-extrabold shadow-sm flex flex-col items-center text-[var(--ink)]">
          <span>eo光</span>
          <span class="mt-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100">関西圏</span>
        </div>
      </div>
    </div>
  </div>
</div>

<h2>ネット代は「月額」だけでなく手間も見る</h2>
<p>固定費の見直しでよくある失敗が、月額だけで判断すること。実際は以下の3点で使い勝手が大きく変わる。</p>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Three Angles</p>
  <ul class="copy-feature-list">
    <li><strong>開始までの速さ</strong>。引っ越し直後にネットがないのはかなり不便</li>
    <li><strong>住む期間</strong>。短期なら工事なしの回線が有利</li>
    <li><strong>利用シーン</strong>。オンライン授業、在宅勤務、動画視聴の比率で必要性能が変わる</li>
  </ul>
</div>

<h2>BIGLOBE WiMAX +5Gが強い場面</h2>
<p><strong>BIGLOBE WiMAX +5G</strong> は、すぐネット環境を作りたい人に強い。工事不要で始めやすく、引っ越しが多い人でも動きやすい。</p>
<ul>
  <li>賃貸で工事確認が面倒な人</li>
  <li>春の引っ越し直後で早くネットを整えたい人</li>
  <li>1〜2年で住み替える可能性がある人</li>
</ul>
<p>とくに大学生や若手社会人の一人暮らしでは、この「工事がいらない」はかなり大きい。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K3+C08PYQ+B4+2BD44I" target="_blank" rel="noopener noreferrer nofollow sponsored">BIGLOBE WiMAX +5Gの詳細を見る</a></p>

<h2>Fon光とeo光を選ぶべき場面</h2>
<p>長く住むなら、結局は光回線の安定感が効いてくる。動画、ゲーム、在宅ワークの比率が高いなら、無線回線より快適になりやすい。</p>
<h3>Fon光が向いている人</h3>
<ul>
  <li>光回線にしたいが月額バランスも重視したい</li>
  <li>首都圏で安定回線を探している</li>
  <li>自宅作業が増えてきた</li>
</ul>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7T0MB6+548I+609HT" target="_blank" rel="noopener noreferrer nofollow sponsored">Fon光の詳細を見る</a></p>

<h3>eo光が向いている人</h3>
<ul>
  <li>関西圏に住んでいる</li>
  <li>引っ越し予定が少なく、長く使う前提で選びたい</li>
  <li>通信の安定性を優先したい</li>
</ul>
<p>エリアが合うなら、まず検討して損はない回線だ。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7SF6PE+3IIQ+5ZMCH" target="_blank" rel="noopener noreferrer nofollow sponsored">eo光の詳細を見る</a></p>

<div class="copy-stat-card">
  <div class="copy-stat-label">Network Fit</div>
  <p class="copy-stat-copy">工事の手間・月額・安定性を全部見る</p>
  <p class="copy-stat-value">3 <span>軸で判断</span></p>
  <p class="copy-stat-note">最安だけで決めると、使い勝手で後悔しやすい</p>
</div>

<h2>迷ったときの決め方</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Quick Decision</p>
  <ul class="copy-feature-list">
    <li><strong>半年〜1年で引っ越すかも</strong> → BIGLOBE WiMAX +5G</li>
    <li><strong>今の部屋でしばらく住む</strong> → 光回線を優先</li>
    <li><strong>関西在住</strong> → eo光を先に確認</li>
    <li><strong>首都圏で光回線を検討</strong> → Fon光を候補に入れる</li>
  </ul>
</div>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>一人暮らしのネット代は、月額だけでなく工事の有無と住む期間で選ぶ</li>
    <li>すぐ使いたいならBIGLOBE WiMAX +5G、長く住むなら光回線が有力</li>
    <li>関西ならeo光、首都圏の光回線候補としてはFon光が見やすい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">候補が見えたら、最後は切り替え前チェックだけ済ませて動く。</p>
  <a href="/posts/tsushinhi-check-before-switch" class="copy-link-button">通信費の申込前チェックを見る</a>
</div>
`;

const utilityEntryContent = `
<div class="copy-callout">
  <p>電気代とガス代は、スマホ代の次に見直す価値が高い固定費です。<br>
  なのに多くの人は後回しにする。理由は単純で、地域や契約が絡んで面倒そうに見えるから。でも実際は、<strong>比較の入口を間違えなければ、通信費の次に効きやすい領域</strong>です。</p>
</div>

<h2>結論：電気・ガスは「後回し」ではなく、通信費の次に見る</h2>
<p>家賃はすぐ動かしにくい。保険は判断が重い。だから、固定費の中で次に見るべきなのは電気・ガスだ。一度切り替えれば毎月効き続ける。</p>

<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Why Utilities Matter</p>
  <ul class="copy-feature-list">
    <li><strong>毎月必ず払う</strong>。だから差額がそのまま積み上がる</li>
    <li><strong>生活水準を落としにくい</strong>。契約先を変えても生活はほぼ変わらない</li>
    <li><strong>通信費の次に着手しやすい</strong>。スマホと違って使用量の調整ではなく、導線の見直しで済む</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Utility Cost</div>
  <p class="copy-stat-copy">電気代 + ガス代は見えにくいが、毎月確実に出ていく</p>
  <p class="copy-stat-value">放置しやすい <span>固定費</span></p>
  <p class="copy-stat-note">だからこそ、導線整理の効果が出やすい</p>
</div>

<h2>なぜ見直しが進まないのか</h2>
<ul>
  <li>地域条件がありそうで触りづらい</li>
  <li>今の契約内容を見ていない</li>
  <li>どこから比較すればいいか分からない</li>
</ul>
<p>要するに、<strong>高いかどうか以前に、判断の入口がない</strong>。だからまずは入口記事で「どの比較導線に進むか」だけ決めればいい。</p>

<h2>どんな人が今すぐ見るべきか</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Good Timing</p>
  <ul class="copy-feature-list">
    <li><strong>引っ越しして契約が変わったばかり</strong></li>
    <li><strong>請求額を見ても高いか分からないまま払っている</strong></li>
    <li><strong>スマホ代やネット代を見直した直後</strong></li>
  </ul>
</div>
<p>このタイミングなら、そのまま電気・ガスも一緒に整えた方が速い。</p>

<h2>電気・ガスの見直しは、最初に比較導線を作るだけでいい</h2>
<p>いきなり契約先を決めなくていい。まずは「ドコモ導線に寄せるのか」「電気の比較をするのか」「ガスは窓口から入るのか」を整理する。ここが決まれば、次の比較記事で十分進められる。</p>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>電気・ガスは通信費の次に見直す価値が高い</li>
    <li>高いか安いかより、まず比較導線を決めることが先</li>
    <li>次は候補を整理する比較記事に進めばいい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">電気・ガスは、どの導線から入るかを先に絞ると迷いにくい。</p>
  <a href="/posts/denki-gas-minaoshi-guide" class="copy-link-button">電気・ガスの比較記事を見る</a>
</div>
`;

const utilitySwitchGuideContent = `
<div class="copy-callout">
  <p>電気代とガス代は、毎月払うのに後回しにされやすい固定費です。<br>
  でも実際は、<strong>切り替えのインパクトが読みやすく、家計に効きやすい</strong>。このページでは <strong>ドコモでんき</strong>、<strong>アルカナエナジー</strong>、<strong>エルピオでんき</strong>、そして比較窓口としての <strong>ガス屋の窓口</strong> をどう使い分けるかを整理します。</p>
</div>

<h2>結論：電気は生活導線、ガスは比較窓口を使うと速い</h2>
<p>固定費の見直しは、安い会社を当てるゲームではない。<strong>いまの生活導線に乗せやすいかどうか</strong>で選ぶ方が失敗しにくい。</p>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>サービス</th>
        <th>こんな人向け</th>
        <th>見どころ</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ドコモでんき</strong></td>
        <td>ドコモ経済圏を使っている人</td>
        <td>スマホやdポイント導線とまとめやすい</td>
      </tr>
      <tr>
        <td><strong>アルカナエナジー</strong></td>
        <td>電気代をシンプルに見直したい人</td>
        <td>切り替え候補として検討しやすい</td>
      </tr>
      <tr>
        <td><strong>エルピオでんき</strong></td>
        <td>電気契約を再比較したい人</td>
        <td>固定費見直しの選択肢として押さえやすい</td>
      </tr>
      <tr>
        <td><strong>ガス屋の窓口</strong></td>
        <td>ガス会社選びで迷っている人</td>
        <td>比較の入口として使いやすい</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="my-8 p-1 sm:p-5">
  <div class="max-w-md mx-auto relative px-4 py-6 border border-[var(--ink-border)] rounded-[2rem] bg-white dark:bg-[var(--ink-surface)] shadow-sm">
    <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white dark:bg-[var(--ink-surface)] px-3 text-xs font-bold text-[var(--ink-muted)] border border-[var(--ink-border)] rounded-full">比較の入口マップ</div>
    
    <div class="space-y-4 pt-2 text-sm">
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/40 text-red-500 dark:text-red-400 flex items-center justify-center shrink-0">
            <svg class="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <div class="flex-1 font-bold">ドコモ経済圏か？</div>
          <div class="text-[var(--accent)] font-bold">➔ ドコモでんき</div>
        </div>
      </div>

      <div class="w-px h-6 bg-[var(--ink-border)] ml-4"></div>

      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400 flex items-center justify-center shrink-0">
            <svg class="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
          </div>
          <div class="flex-1 font-bold">電気だけの見直しか？</div>
          <div class="text-[var(--ink-muted)] font-bold text-xs">➔ アルカナエナジー<br/>➔ エルピオでんき</div>
        </div>
      </div>

      <div class="w-px h-6 bg-[var(--ink-border)] ml-4"></div>

      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400 flex items-center justify-center shrink-0">
            <svg class="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path></svg>
          </div>
          <div class="flex-1 font-bold">ガスから見直すか？</div>
          <div class="text-[var(--ink-muted)] font-bold text-xs">➔ ガス屋の窓口</div>
        </div>
      </div>
    </div>
  </div>
</div>

<h2>電気・ガスが後回しになる理由</h2>
<p>スマホ代やサブスクと違って、電気・ガスは「地域で決まっている感じ」があって触りづらい。でもそこが落とし穴だ。思考停止で払い続けると、何年も同じ固定費を背負うことになる。</p>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Common Mistake</p>
  <ul class="copy-feature-list">
    <li><strong>請求書を見ても高いか安いか判断していない</strong></li>
    <li><strong>契約先を変えるのが面倒そうで止まる</strong></li>
    <li><strong>スマホやポイントとの相性を見ていない</strong></li>
  </ul>
</div>

<h2>ドコモでんきを先に見るべき人</h2>
<p>スマホがドコモ系で、dポイントを集めているなら、<strong>ドコモでんき</strong> はかなり自然な候補になる。固定費は「得する額」だけでなく、管理のしやすさも重要だ。同じ経済圏にまとめた方が追いやすい。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7RTR3M+50+83SRAP" target="_blank" rel="noopener noreferrer nofollow sponsored">ドコモでんきの詳細を見る</a></p>

<h2>アルカナエナジーとエルピオでんきの使い分け</h2>
<p><strong>アルカナエナジー</strong> と <strong>エルピオでんき</strong> は、どちらも「いまの電気契約を本気で見直す」フェーズで比較対象に入れやすい。</p>
<h3>アルカナエナジーが向くケース</h3>
<ul>
  <li>いまの電気代を別の選択肢で見直したい</li>
  <li>固定費を一つずつ軽くしたい</li>
  <li>まず候補を増やして比較したい</li>
</ul>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7ZKDYQ+5HNU+5YZ75" target="_blank" rel="noopener noreferrer nofollow sponsored">アルカナエナジーの詳細を見る</a></p>

<h3>エルピオでんきが向くケース</h3>
<ul>
  <li>電気代の契約先を改めて見直したい</li>
  <li>通信費の次に光熱費へ着手したい</li>
  <li>候補を広げて比較したい</li>
</ul>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+8BH22A+4AXS+60OXD" target="_blank" rel="noopener noreferrer nofollow sponsored">エルピオでんきの詳細を見る</a></p>

<h2>ガスは「ガス屋の窓口」で入口を作る</h2>
<p>ガス代は地域差や供給条件が絡むので、自力で全部調べると面倒だ。そこで<strong>ガス屋の窓口</strong>のような比較導線を使うと、検討の入口を作りやすい。</p>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Gas Strategy</p>
  <ul class="copy-feature-list">
    <li><strong>ガスは最初から1社に決め打ちしない</strong>。比較の導線が重要</li>
    <li><strong>電気と同時に見直すと家計管理がラク</strong></li>
    <li><strong>引っ越し時や更新時は特にチャンス</strong></li>
  </ul>
</div>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM" target="_blank" rel="noopener noreferrer nofollow sponsored">ガス屋の窓口の詳細を見る</a></p>

<div class="copy-stat-card">
  <div class="copy-stat-label">Utility Review</div>
  <p class="copy-stat-copy">スマホ代の次に見直すべき固定費</p>
  <p class="copy-stat-value">電気 + ガス <span>の導線整理</span></p>
  <p class="copy-stat-note">家賃より動かしやすく、サブスクより額が大きいことも多い</p>
</div>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>電気・ガスは後回しにされやすいが、固定費見直しの効果が出やすい</li>
    <li>ドコモ経済圏ならドコモでんき、電気比較ならアルカナエナジーとエルピオでんきが候補</li>
    <li>ガスはガス屋の窓口を入口にすると比較を進めやすい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">比較して候補が見えたら、次は申し込み前の確認事項をつぶしてから動く。</p>
  <a href="/posts/denki-gas-check-before-switch" class="copy-link-button">電気・ガスの申込前チェックを見る</a>
</div>
`;

const utilityPreApplyContent = `
<div class="copy-callout">
  <p>電気やガスの見直しで止まりやすいのは、比較のあとです。<br>
  「本当に切り替えて大丈夫か」「解約金はあるのか」「賃貸でも問題ないのか」。ここで迷って手が止まる人が多い。だから最後は、<strong>申し込み前に確認する項目を先に潰してしまう</strong>のが正解です。</p>
</div>

<h2>結論：申込前は3つだけ確認すればいい</h2>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Before You Apply</p>
  <ul class="copy-feature-list">
    <li><strong>いまの契約内容</strong>。契約先、更新月、違約金の有無を確認する</li>
    <li><strong>住んでいるエリアと建物条件</strong>。対応エリア外だと比較しても意味がない</li>
    <li><strong>自分に合う導線</strong>。ドコモ経済圏か、電気比較か、ガス比較かを先に決める</li>
  </ul>
</div>
<p>この3つを確認してから進めれば、申し込み直前で止まりにくい。</p>

<div class="copy-stat-card">
  <div class="copy-stat-label">Final Check</div>
  <p class="copy-stat-copy">比較のあとに必要なのは、情報を増やすことではない</p>
  <p class="copy-stat-value">3 <span>項目で十分</span></p>
  <p class="copy-stat-note">確認不足による先延ばしを防ぐためのチェック</p>
</div>

<h2>まず確認するのは「いまの契約」</h2>
<p>電気・ガスの切り替えで最初に見るべきなのは、今の契約だ。料金の細かい比較より先に、切り替えて問題ない状態かどうかを確認する。</p>
<ul>
  <li>契約名義が自分かどうか</li>
  <li>更新月や解約金の有無</li>
  <li>紙の請求書ではなくWeb明細に入れるか</li>
</ul>
<p>ここが曖昧だと、申し込み手前で止まる。</p>

<h2>ドコモでんきが向いている人は、そのまま進めていい</h2>
<p>スマホがドコモ系で、dポイント導線に寄せたいなら、<strong>ドコモでんき</strong> はかなり自然だ。比較で迷うより、いまの生活導線に寄せる方が管理しやすい。</p>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Good Fit</p>
  <ul class="copy-feature-list">
    <li><strong>dポイントを使っている</strong></li>
    <li><strong>スマホとまとめて把握したい</strong></li>
    <li><strong>電気だけ先に見直したい</strong></li>
  </ul>
</div>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7RTR3M+50+83SRAP" target="_blank" rel="noopener noreferrer nofollow sponsored">ドコモでんきの詳細を見る</a></p>

<h2>電気の比較を続けるなら、アルカナエナジーとエルピオでんき</h2>
<p>まだ「どっちが自分向きか」を見たいなら、<strong>アルカナエナジー</strong> と <strong>エルピオでんき</strong> を候補として見れば十分だ。候補を増やしすぎると、逆に動けなくなる。</p>
<h3>アルカナエナジーが向く人</h3>
<ul>
  <li>電気代をまず別の会社で見直したい</li>
  <li>固定費を一つずつ軽くしたい</li>
  <li>比較対象を2つ程度に絞りたい</li>
</ul>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7ZKDYQ+5HNU+5YZ75" target="_blank" rel="noopener noreferrer nofollow sponsored">アルカナエナジーの詳細を見る</a></p>

<h3>エルピオでんきが向く人</h3>
<ul>
  <li>電気契約を再比較したい</li>
  <li>通信費の次に光熱費を本気で見直したい</li>
  <li>別の候補も押さえておきたい</li>
</ul>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+8BH22A+4AXS+60OXD" target="_blank" rel="noopener noreferrer nofollow sponsored">エルピオでんきの詳細を見る</a></p>

<h2>ガスは比較窓口から入る方が速い</h2>
<p>ガス会社は地域条件が絡むので、自分で1社ずつ追うより、比較窓口に寄せた方が早い。特にまだ「どこから始めればいいか分からない」なら、<strong>ガス屋の窓口</strong> のような入口が使いやすい。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM" target="_blank" rel="noopener noreferrer nofollow sponsored">ガス屋の窓口の詳細を見る</a></p>

<h2>最後に迷ったら、この基準で決める</h2>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>状況</th>
        <th>最初に開く先</th>
        <th>理由</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>dポイント導線に寄せたい</td>
        <td><strong>ドコモでんき</strong></td>
        <td>生活導線と一緒に管理しやすい</td>
      </tr>
      <tr>
        <td>電気を比較して選びたい</td>
        <td><strong>アルカナエナジー / エルピオでんき</strong></td>
        <td>候補を絞って動きやすい</td>
      </tr>
      <tr>
        <td>ガス会社の入口が分からない</td>
        <td><strong>ガス屋の窓口</strong></td>
        <td>比較の入口として使いやすい</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>申し込み前は、今の契約・エリア条件・自分に合う導線の3つだけ見ればいい</li>
    <li>ドコモ経済圏ならドコモでんき、電気比較ならアルカナエナジーかエルピオでんき</li>
    <li>ガスで止まるなら、ガス屋の窓口を入口にすると進めやすい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Take Action</p>
  <p class="copy-cta-title">まだ迷うなら、まずはガスや電気の入口を1つ開いて、条件確認だけ先に進める。</p>
  <a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM" target="_blank" rel="noopener noreferrer nofollow sponsored" class="copy-link-button">ガス屋の窓口を開く</a>
</div>
`;

const communicationPreApplyContent = `
<div class="copy-callout">
  <p>通信費の見直しで止まりやすいのは、比較のあとです。<br>
  「MNPって面倒そう」「工事が必要か分からない」「解約金ってあるのか」。ここで不安が増えて止まる。だから最後は、<strong>切り替え前に確認する項目を絞って、動ける状態にする</strong>のが正解です。</p>
</div>

<h2>結論：通信費の切り替え前は3つだけ確認すればいい</h2>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Switch Check</p>
  <ul class="copy-feature-list">
    <li><strong>今の契約</strong>。更新月、違約金、MNP予約の要否を見る</li>
    <li><strong>使い方</strong>。外でどれだけ使うか、家でWi-Fiがあるかを確認する</li>
    <li><strong>住む期間</strong>。短期か長期かで、WiMAXか光回線かが変わる</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Before Switching</div>
  <p class="copy-stat-copy">比較のあとに必要なのは追加情報ではなく、最終判断の軸</p>
  <p class="copy-stat-value">3 <span>項目で十分</span></p>
  <p class="copy-stat-note">確認不足で先延ばししないための最低限</p>
</div>

<h2>スマホ代だけ下げるなら、格安SIMで進めていい</h2>
<p>家にWi-Fiがあり、外ではそこまで大量に使わないなら、まず格安SIMで進めればいい。特に毎月のデータ量が一定なら、候補を2つまで絞れば十分だ。</p>
<ul>
  <li>シンプルに月額を下げたい → <strong>DTI SIM</strong></li>
  <li>使う月と使わない月の差がある → <strong>BB.exciteモバイル</strong></li>
</ul>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3KLNG2+1QFI+2Z68LU" target="_blank" rel="noopener noreferrer nofollow sponsored">DTI SIMの詳細を見る</a></p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3MDY9E+7JY+2BCWEQ" target="_blank" rel="noopener noreferrer nofollow sponsored">BB.exciteモバイルの詳細を見る</a></p>

<h2>自宅ネットまで見直すなら、住む期間で決める</h2>
<p>一人暮らしで自宅ネットも見直すなら、速度より先に「どれくらいこの部屋に住むか」を見る。ここを外すと、月額だけで選んで後悔しやすい。</p>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Home Network</p>
  <ul class="copy-feature-list">
    <li><strong>短期・引っ越し予定あり</strong> → BIGLOBE WiMAX +5G</li>
    <li><strong>首都圏で長く住む</strong> → Fon光</li>
    <li><strong>関西で長く住む</strong> → eo光</li>
  </ul>
</div>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K3+C08PYQ+B4+2BD44I" target="_blank" rel="noopener noreferrer nofollow sponsored">BIGLOBE WiMAX +5Gの詳細を見る</a></p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7T0MB6+548I+609HT" target="_blank" rel="noopener noreferrer nofollow sponsored">Fon光の詳細を見る</a></p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ702+7SF6PE+3IIQ+5ZMCH" target="_blank" rel="noopener noreferrer nofollow sponsored">eo光の詳細を見る</a></p>

<h2>最後に迷ったら、この基準で決める</h2>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>状況</th>
        <th>最初に見る先</th>
        <th>理由</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>家にWi-Fiがあり、スマホ代だけ下げたい</td>
        <td><strong>DTI SIM / BB.exciteモバイル</strong></td>
        <td>月額差が出やすい</td>
      </tr>
      <tr>
        <td>引っ越し予定がある</td>
        <td><strong>BIGLOBE WiMAX +5G</strong></td>
        <td>工事なしで動きやすい</td>
      </tr>
      <tr>
        <td>同じ部屋に長く住む</td>
        <td><strong>Fon光 / eo光</strong></td>
        <td>光回線の安定性が効きやすい</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>通信費の切り替え前は、今の契約・使い方・住む期間の3つだけ見ればいい</li>
    <li>スマホ代だけなら格安SIM、自宅ネットまで含むなら住む期間で判断する</li>
    <li>迷ったら候補を1つだけ開いて、条件確認から先に進めれば止まりにくい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Take Action</p>
  <p class="copy-cta-title">引っ越し予定があるなら、まずは工事なし回線から見て判断を早める。</p>
  <a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K3+C08PYQ+B4+2BD44I" target="_blank" rel="noopener noreferrer nofollow sponsored" class="copy-link-button">BIGLOBE WiMAX +5Gを見る</a>
</div>
`;

const creditCardEntryContent = `
<div class="copy-callout">
  <p>固定費をクレカ払いにまとめたいけど、どのカードを軸に選べばいいのか分からない。<br>
  それ、かなり普通です。還元率だけ見ても決まらないし、キャンペーンだけ追うと失敗しやすい。<strong>最初の1枚は、固定費と相性がいいかどうかで選ぶ</strong>のが正解です。</p>
</div>

<h2>結論：最初の1枚は「年会費無料」と「管理のしやすさ」で決める</h2>
<p>固定費用のクレカは、メイン決済用だ。だから見栄や特典より、毎月持ち続けやすいかどうかを先に見る。最初の軸はシンプルでいい。</p>

<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Card Basics</p>
  <ul class="copy-feature-list">
    <li><strong>年会費無料</strong>。維持コストのあるカードを固定費用の1枚目にしない</li>
    <li><strong>明細が見やすい</strong>。固定費の管理がしやすい方が強い</li>
    <li><strong>普段使いしやすい</strong>。コンビニやサブスクでも違和感なく使える</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Card Role</div>
  <p class="copy-stat-copy">固定費カードに必要なのは、派手さより運用のしやすさ</p>
  <p class="copy-stat-value">無料 + 管理 <span>が最優先</span></p>
  <p class="copy-stat-note">還元率はそのあとで見る</p>
</div>

<h2>固定費用クレカで避けたい失敗</h2>
<ul>
  <li>年会費がかかるカードを勢いで作る</li>
  <li>特典目当てで何枚も作る</li>
  <li>リボ払い設定や分割前提にしてしまう</li>
</ul>
<p>固定費用の1枚目は、<strong>増やす前に「これでまとめられるか」を見る</strong>方が強い。</p>

<h2>どんな人が今すぐカード比較に進むべきか</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Good Timing</p>
  <ul class="copy-feature-list">
    <li><strong>口座振替の固定費をクレカに変えたい</strong></li>
    <li><strong>大学生・若手社会人で最初の1枚を選びたい</strong></li>
    <li><strong>カードを増やしすぎずに済ませたい</strong></li>
  </ul>
</div>
<p>この状態なら、次は3枚程度の比較記事で十分だ。候補を絞ってから申し込んだ方が失敗しにくい。</p>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>固定費用の1枚目は、年会費無料と管理のしやすさで選ぶ</li>
    <li>還元率だけで決めると、運用で失敗しやすい</li>
    <li>次は候補を3枚くらいに絞る比較記事へ進めばいい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">固定費用のカード候補を3枚に絞って、向いている人ごとに見る。</p>
  <a href="/posts/daigakusei-credit-card-3sen" class="copy-link-button">クレジットカード比較を見る</a>
</div>
`;

const creditCardPreApplyContent = `
<div class="copy-callout">
  <p>クレジットカードは、比較より申し込み前で失敗しやすい。<br>
  年会費、支払い設定、作りすぎ、リボ払い。ここを雑にすると、節約のつもりが逆に面倒になる。だから最後は、<strong>申し込み前に見る項目を絞っておく</strong>のが大事です。</p>
</div>

<h2>結論：申し込み前は4つだけ確認する</h2>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Apply Checklist</p>
  <ul class="copy-feature-list">
    <li><strong>年会費</strong>。固定費用の1枚目は無料を優先する</li>
    <li><strong>支払い方法</strong>。初期設定が1回払いかを確認する</li>
    <li><strong>作る枚数</strong>。最初は1〜2枚で止める</li>
    <li><strong>固定費の切替先</strong>。何をそのカードに集めるかを決める</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Last Check</div>
  <p class="copy-stat-copy">カード選びで大事なのは、申し込み後に困らないこと</p>
  <p class="copy-stat-value">4 <span>項目だけ</span></p>
  <p class="copy-stat-note">比較で迷うより、申込後の運用ミスを防ぐ</p>
</div>

<h2>リボ払いだけは避ける</h2>
<p>一番危ないのはこれだ。ポイントや入会特典より前に、<strong>リボ払い設定になっていないか</strong>を確認する。固定費用のカードは毎月確実に請求が乗るので、ここがズレると後で重くなる。</p>

<h2>固定費に集める支払いを先に決める</h2>
<p>カードを作ってから何に使うか考えると、結局バラける。だから先に切替対象を決める。</p>
<ul>
  <li>スマホ代</li>
  <li>サブスク</li>
  <li>光熱費</li>
  <li>ネット回線</li>
</ul>
<p>これを決めてから申し込むと、カードを作る意味がはっきりする。</p>

<h2>迷ったら、年会費無料で管理しやすいカードを選ぶ</h2>
<p>比較記事を読んでも決めきれないなら、無料で持てて管理しやすいカードを優先すればいい。固定費用の1枚目で完璧を狙う必要はない。</p>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Good Default</p>
  <ul class="copy-feature-list">
    <li><strong>年会費がかからない</strong></li>
    <li><strong>優待や保険も最低限ある</strong></li>
    <li><strong>若手でも持ちやすい</strong></li>
  </ul>
</div>
<p>その意味で、<strong>エポスカード</strong> はかなり扱いやすい候補だ。</p>
<p>＞＞<a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K3+BMJR1U+38L8+BXQOH" target="_blank" rel="noopener noreferrer nofollow sponsored">エポスカードの詳細を見る</a></p>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>申し込み前は、年会費・支払い方法・枚数・切替対象の4つだけ確認すればいい</li>
    <li>一番避けるべきなのは、リボ払い設定の見落とし</li>
    <li>迷ったら年会費無料で管理しやすいカードを選べば大きく外しにくい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Take Action</p>
  <p class="copy-cta-title">固定費用の1枚目を作るなら、まずは無料で持ちやすい候補から進める。</p>
  <a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K3+BMJR1U+38L8+BXQOH" target="_blank" rel="noopener noreferrer nofollow sponsored" class="copy-link-button">エポスカードを見る</a>
</div>
`;

const investmentEntryContent = `
<div class="copy-callout">
  <p>固定費を見直して毎月少しお金が残るようになったら、次に考えるべきは「そのお金をどう寝かせないか」です。<br>
  ここで散財に戻ると、固定費改善の効果が薄れる。だから、<strong>浮いたお金の次の置き場として証券口座を作る</strong>のが自然な流れになります。</p>
</div>

<h2>結論：投資は「固定費を下げたあと」に始めると続きやすい</h2>
<p>いきなり投資から入ると、毎月のキャッシュが不安定で続かない。逆に固定費を軽くしたあとなら、余剰資金の流れが見えやすくなる。だから順番が大事だ。</p>

<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Why Now</p>
  <ul class="copy-feature-list">
    <li><strong>毎月の余剰資金が読みやすい</strong>。投資に回せる額を無理なく決めやすい</li>
    <li><strong>固定費改善の成果を消費で溶かしにくい</strong>。次の置き場を先に作れる</li>
    <li><strong>証券口座は作ってから考える余地がある</strong>。最初から完璧を求めなくていい</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Money Flow</div>
  <p class="copy-stat-copy">固定費で浮いたお金を、そのまま眠らせない</p>
  <p class="copy-stat-value">削減 → 口座 <span>の順で進める</span></p>
  <p class="copy-stat-note">先に支出を整えると、投資判断がぶれにくい</p>
</div>

<h2>証券口座を後回しにすると何が起きるか</h2>
<ul>
  <li>浮いたお金がそのまま生活費に吸われる</li>
  <li>使い道が決まらず、結局ただ残高が増えるだけになる</li>
  <li>始めるタイミングをずっと逃し続ける</li>
</ul>
<p>投資で大事なのは、最初の一歩を軽くすることだ。だから最初は「どの口座を作るか」より、<strong>まず証券口座を持つ</strong>ことに意味がある。</p>

<h2>最初の候補は、迷わず絞った方がいい</h2>
<p>証券口座は選択肢が多いが、最初から10社比較しても前に進みにくい。このページでは、<strong>DMM株</strong> を中心に、始めやすさと判断の軽さを軸に見る。</p>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>投資は固定費改善のあとに始める方が続きやすい</li>
    <li>浮いたお金の置き場を作る意味で、証券口座の開設は早い方がいい</li>
    <li>次はDMM株が向いている人を見て、判断を具体化すればいい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">DMM株が向いている人と、いま作るべきかどうかを次で判断する。</p>
  <a href="/posts/dmm-kabu-fit-guide" class="copy-link-button">DMM株の判断ガイドを見る</a>
</div>
`;

const investmentComparisonContent = `
<div class="copy-callout">
  <p>DMM株って実際どうなのか。<br>
  ここで知りたいのは、最強かどうかではない。<strong>自分みたいな人が、いま口座を作る候補としてアリかどうか</strong>です。このページでは、DMM株を「固定費改善の次の一手」として見るときの判断軸だけに絞ります。</p>
</div>

<h2>結論：固定費改善の次に証券口座を作るなら、DMM株は見やすい候補</h2>
<p>投資初心者に必要なのは、情報量の多さより「迷わず一歩目を踏めること」だ。DMM株は、最初の候補として判断材料を整理しやすい。</p>

<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Good Fit</p>
  <ul class="copy-feature-list">
    <li><strong>固定費改善の次に投資を始めたい人</strong></li>
    <li><strong>証券口座選びで長く悩みたくない人</strong></li>
    <li><strong>まずは1社で動き出したい人</strong></li>
  </ul>
</div>

<h2>DMM株を候補に入れる理由</h2>
<ul>
  <li>最初の候補として情報を整理しやすい</li>
  <li>固定費改善のあとに始める流れと相性がいい</li>
  <li>証券口座を後回しにして止まりがちな人でも判断しやすい</li>
</ul>
<p>最初の口座は、完璧な比較よりも「今の自分が動けるか」で選ぶ方が前に進みやすい。</p>

<div class="copy-stat-card">
  <div class="copy-stat-label">Decision Point</div>
  <p class="copy-stat-copy">比較で止まるより、候補を1つ決めて次へ進む</p>
  <p class="copy-stat-value">1口座 <span>に絞る</span></p>
  <p class="copy-stat-note">入口で悩みすぎない方が、実際には進みやすい</p>
</div>

<h2>向いていない人もいる</h2>
<p>いま生活防衛資金が不安定な人や、固定費改善前の人はまだ早い。投資の前に、先に毎月の出入りを整えた方がいい。投資は「余ったお金の置き場」だからだ。</p>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>DMM株は、固定費改善後に投資を始める人の候補として見やすい</li>
    <li>最初の口座は、最強比較より「今動けるか」で選ぶ方が前に進む</li>
    <li>次は申込前チェックを見て、作る前の不安だけ先につぶせばいい</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">口座開設前に確認する項目だけ先につぶして、迷いを残さず進める。</p>
  <a href="/posts/dmm-kabu-check-before-apply" class="copy-link-button">DMM株の申込前チェックを見る</a>
</div>
`;

const investmentPreApplyContent = `
<div class="copy-callout">
  <p>証券口座は、比較記事を読んだあとで止まりやすい。<br>
  「いま作って大丈夫か」「どの資金で始めるか」「固定費改善が先じゃないか」。ここで止まる人が多い。だから最後は、<strong>申込前に見る項目を絞って行動に変える</strong>のが正解です。</p>
</div>

<h2>結論：申込前は3つだけ確認する</h2>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Before Apply</p>
  <ul class="copy-feature-list">
    <li><strong>余剰資金があるか</strong>。固定費改善後に残るお金で始める</li>
    <li><strong>生活防衛資金を崩さないか</strong>。日常資金と混ぜない</li>
    <li><strong>最初の目的を絞る</strong>。いきなり広げず、証券口座を作るところまででいい</li>
  </ul>
</div>

<div class="copy-stat-card">
  <div class="copy-stat-label">Apply Check</div>
  <p class="copy-stat-copy">投資前に必要なのは、知識量より資金の分離</p>
  <p class="copy-stat-value">3項目 <span>で足りる</span></p>
  <p class="copy-stat-note">不安を増やすより、止まる理由を減らす</p>
</div>

<h2>固定費改善がまだなら、そっちが先</h2>
<p>投資は毎月の余剰資金が見えてからの方がいい。通信費や光熱費、支払い導線がまだ整っていないなら、口座開設より先にそこを直した方が続きやすい。</p>

<h2>DMM株を開く前に意識すること</h2>
<ul>
  <li>生活費口座と投資用のお金を分ける</li>
  <li>最初から大きく動かそうとしない</li>
  <li>口座を作ること自体を最初のゴールにする</li>
</ul>
<p>この3つで十分だ。最初の壁は「何を買うか」より「口座を開くかどうか」にある。</p>

<h2>まとめ</h2>
<div class="copy-box copy-box--summary">
  <p class="copy-eyebrow">Summary</p>
  <ul class="copy-summary-list">
    <li>申込前は、余剰資金・生活防衛資金・最初の目的の3つだけ見ればいい</li>
    <li>固定費改善がまだなら、投資より先に支出導線を整える</li>
    <li>準備ができているなら、口座開設を最初のゴールにすれば十分</li>
  </ul>
</div>

<div class="copy-cta">
  <p class="copy-cta-kicker">Take Action</p>
  <p class="copy-cta-title">固定費改善の次の置き場を作るなら、まずは証券口座を1つ開いて前に進める。</p>
  <a href="https://px.a8.net/svt/ejp?a8mat=4AZ8K3+AO0LYQ+1WP2+15SMO3" target="_blank" rel="noopener noreferrer nofollow sponsored" class="copy-link-button">DMM株の詳細を見る</a>
</div>
`;

const subscriptionEntryContent = `
<div class="copy-callout">
  <p>サブスクは1件ごとの金額が小さいので放置されやすい。でも、<strong>使っていない月額課金が3つあるだけで、年間では数万円単位で消える。</strong><br>
  固定費を減らしたいなら、スマホ代の次にサブスクを見直すのはかなり合理的です。この記事では、何から洗い出して、どういう順番で整理すると失敗しにくいかをまとめます。</p>
</div>

<h2>結論：サブスク見直しは「利用頻度」と「代替の有無」で切る</h2>
<p>先に結論を言う。サブスクは以下の順番で判断すると速い。</p>
<ol>
  <li><strong>1か月以上使っていないもの</strong>を切る</li>
  <li><strong>似た役割のサービスが重複しているもの</strong>を1つに絞る</li>
  <li><strong>無料プランで代替できるもの</strong>を切り替える</li>
</ol>
<p>この順番で見れば、「何となく入ったけど使っていない月額課金」をかなり減らせる。最初から全部を我慢で切る必要はない。<strong>使っていないものから落とす</strong>だけで十分効果が出る。</p>

<h2>サブスクが家計を重くする理由</h2>
<p>サブスクの厄介なところは、1件ごとの負担感が薄いことだ。動画1,000円前後、音楽1,000円前後、クラウド保存数百円、アプリ課金数百円。どれも単体では小さい。</p>
<p>でも、5件で月5,000円、10件で月1万円になる。年間では6万円から12万円。これは格安SIMに乗り換えたときの節約額に近い。<strong>小さい課金を束ねると、大きい固定費になる</strong>。</p>
<ul>
  <li>動画配信を2つ以上契約している</li>
  <li>学生時代に入ったままの学割や無料体験が残っている</li>
  <li>アプリ課金をApp StoreやGoogle Play経由で把握できていない</li>
  <li>クレカ明細を見ても、何の月額課金かすぐ分からない</li>
</ul>
<p>この状態なら、見直し余地はかなり大きい。</p>

<h2>最初に洗い出すべきサブスクはこの4つ</h2>
<h3>1. 動画系</h3>
<p>Netflix、U-NEXT、Hulu、Disney+、ABEMA、Amazon Prime Video など。複数入っていても、実際によく開いているのは1つか2つに偏りやすい。</p>

<h3>2. 音楽系</h3>
<p>Spotify、Apple Music、YouTube Music など。家族プランや学割の切れ目で料金が上がっていることもある。</p>

<h3>3. 買い物・配送系</h3>
<p>Amazon Prime のように便利だけど、使う月と使わない月の差が大きいもの。年払いのまま惰性で続けると見落としやすい。</p>

<h3>4. アプリ・クラウド系</h3>
<p>ストレージ、画像編集、勉強アプリ、AIツールなど。無料プランに戻せるものも多く、最初に切りやすい。</p>

<h2>サブスク整理で失敗しにくい進め方</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">3 Step / 見直しの順番</p>
  <ul class="copy-feature-list">
    <li><strong>明細を1か月分だけ見る</strong>。カード明細、App Store、Google Play、携帯料金のまとめ払いを確認する</li>
    <li><strong>週1回も使わないものに印をつける</strong>。切る候補を感覚ではなく頻度で決める</li>
    <li><strong>今月中に解約予約する</strong>。次回更新日を過ぎる前に止める</li>
  </ul>
</div>
<p>重要なのは、気合いで全部をやめないこと。必要なものは残していい。固定費改善は我慢大会ではなく、<strong>使っていない支出を止める作業</strong>だ。</p>

<h2>残すべきサブスクもある</h2>
<p>毎日使う音楽配信や、仕事・学習で使うクラウドツールまで全部切る必要はない。むしろ毎日の満足度や作業効率に直結するなら残した方がいい。</p>
<p>判断基準はシンプルで、<strong>月額料金以上の利用価値があるか</strong>。たとえば毎日通学中に音楽を聴くなら、月1,000円は十分に回収しやすい。逆に、月1回しか見ない動画サービスは重い。</p>

<h2>まとめ</h2>
<p>サブスク見直しは、固定費改善の中でもすぐ着手しやすい。やることは次の3つだけだ。</p>
<ol>
  <li>カード明細とアプリ課金を1か月分洗い出す</li>
  <li>利用頻度が低いものと重複課金を切る</li>
  <li>残すものは「なぜ残すか」を決めて惰性を止める</li>
</ol>
<p>次は、どのサブスクを残してどれを切るかを、用途別に整理していく。</p>
<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">月額課金は全部切ればいいわけじゃない。残すべきものと削るべきものを分ける。</p>
  <a href="/posts/subscription-keep-or-cut-guide" class="copy-link-button">残すサブスクと切るサブスクを見る</a>
</div>
`;

const subscriptionComparisonContent = `
<p><strong>「サブスク多いのは分かってる。でも何を残せばいいか分からない」</strong></p>
<p>その状態なら、金額より先に<strong>役割が重複しているか</strong>で切るのが早い。この記事では、動画・音楽・買い物・ツール系に分けて、残すべき課金と切るべき課金の判断軸を整理する。</p>

<h2>結論：重複しているジャンルから1つに絞る</h2>
<div class="copy-table">
  <table>
    <thead>
      <tr>
        <th>ジャンル</th>
        <th>残しやすい条件</th>
        <th>切りやすい条件</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>動画</strong></td>
        <td>毎週見ている作品や独占配信がある</td>
        <td>見たい作品がないまま惰性で継続</td>
      </tr>
      <tr>
        <td><strong>音楽</strong></td>
        <td>毎日通学・通勤で使う</td>
        <td>無料版や動画アプリで足りている</td>
      </tr>
      <tr>
        <td><strong>買い物</strong></td>
        <td>配送特典や会員特典を毎月使う</td>
        <td>年に数回しか恩恵を受けない</td>
      </tr>
      <tr>
        <td><strong>ツール</strong></td>
        <td>仕事・学習で毎週使う</td>
        <td>無料プランに戻しても困らない</td>
      </tr>
    </tbody>
  </table>
</div>
<p>同じジャンルに2つ以上入っているなら、まずそこが削減ポイントになる。<strong>全部必要なのではなく、比較をサボっているだけ</strong>というケースが多い。</p>

<h2>動画サブスクは「今月見る作品があるか」で決める</h2>
<p>動画配信は一番重複しやすい。Netflix と Disney+、Prime Video と U-NEXT のように複数契約していても、毎週開くのはだいたい1つに偏る。</p>
<ul>
  <li>独占配信の作品を追っているなら残す</li>
  <li>「いつでも見られるから」で残しているなら切る</li>
  <li>見たい作品が出た月だけ再加入するのは普通にアリ</li>
</ul>
<p>動画系は入り直しやすいので、迷ったら一度切って困るかを見るのが早い。</p>

<h2>音楽サブスクは頻度が高いなら残しやすい</h2>
<p>音楽配信は、通学・通勤・作業中に毎日使うなら残す価値が高い。月1,000円前後でも、毎日1時間以上使うなら満足度は高い。</p>
<p>逆に、YouTube で十分、ラジオ感覚でしか使っていない、という状態なら無料版でも足りる可能性がある。音楽系は1つで十分なので、<strong>複数契約はほぼ不要</strong>だ。</p>

<h2>買い物系は「特典を回収できているか」で見る</h2>
<p>Amazon Prime のような買い物系は、配送特典だけでなく動画、音楽、セール参加権などがセットになっている。そのため「何となく得している気がする」状態になりやすい。</p>
<p>でも見るべきなのは、毎月どれだけ恩恵を受けているかだ。</p>
<ul>
  <li>月に何回注文しているか</li>
  <li>お急ぎ便や配送料無料を使っているか</li>
  <li>付帯サービスを実際に開いているか</li>
</ul>
<p>ここが弱いなら、見直し候補になる。</p>

<h2>ツール系は無料プランに戻して困るかで判定する</h2>
<p>AIツール、画像編集、クラウド保存、勉強アプリは、無料プランに戻せるものが多い。学生や若手社会人ほど、キャンペーン期間や勢いで入ったまま残っているケースがある。</p>
<p>一度無料プランに戻して困らないなら、有料を維持する理由は薄い。逆に、仕事で毎週使うなら必要経費として残すべきだ。</p>

<h2>残すサブスクを減らしすぎない方がいい理由</h2>
<p>固定費改善は、満足度をゼロにすることではない。毎日使うものまで切ってストレスが増えるなら、その見直しは失敗だ。重要なのは、<strong>惰性を消して、残すものを意識的に選ぶこと</strong>。</p>
<p>つまり「全部切る」ではなく「理由なく払っているものだけ止める」が正解になる。</p>

<h2>まとめ</h2>
<p>サブスク整理は、ジャンルごとの重複から見ると判断しやすい。</p>
<ol>
  <li>動画は今月見る作品があるか</li>
  <li>音楽は毎日使うか</li>
  <li>買い物系は特典を回収できているか</li>
  <li>ツール系は無料プランで足りるか</li>
</ol>
<p>次は、実際に解約する前に損しやすいポイントを確認する。更新日や年払い、データ消失の見落としだけ先に潰しておく。</p>
<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">解約で損しないために、更新日と残データだけは先に確認しておく。</p>
  <a href="/posts/subscription-cancel-check-before" class="copy-link-button">サブスク解約前チェックを見る</a>
</div>
`;

const subscriptionPreApplyContent = `
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Before Cancel</p>
  <p>サブスクは勢いで解約すると、<strong>年払いの残期間、ダウンロード済みデータ、学割の再加入条件</strong>で後悔しやすい。切る判断は正しいとしても、止め方を雑にすると損する。</p>
</div>

<h2>結論：解約前に見るべきは「更新日・年払い・保存データ」の3つだけ</h2>
<p>サブスク解約前の確認事項は多そうに見えるが、実際は次の3つで足りる。</p>
<ol>
  <li><strong>次回更新日がいつか</strong></li>
  <li><strong>月払いか年払いか</strong></li>
  <li><strong>解約したら消えるデータがあるか</strong></li>
</ol>
<p>ここを押さえれば、解約の失敗はほぼ防げる。</p>

<h2>1. 更新日を見ないまま解約しない</h2>
<p>一番よくある失敗がこれだ。App Store や Google Play 経由の課金、Web から契約した課金では、更新日の表示場所が違う。どこで契約したか分からないまま解約しようとして迷う人も多い。</p>
<ul>
  <li>iPhone なら Apple ID のサブスクリプション管理</li>
  <li>Android なら Google Play の定期購入</li>
  <li>Web 契約なら各サービスのアカウント設定</li>
</ul>
<p>先に更新日を確認して、「今止めても今月末まで使えるのか」「即時停止なのか」を見ておく。ここを間違えると、使える期間を自分で捨てることになる。</p>

<h2>2. 年払いは返金条件を必ず確認する</h2>
<p>サブスクの中には、月払いより割安な代わりに年払いへ誘導しているものが多い。問題は、途中解約で返金されないケースが普通にあることだ。</p>
<p>年払いのサービスを切るなら、次のどちらかで判断する。</p>
<ul>
  <li>更新直前ならそのまま停止予約する</li>
  <li>まだ期間が長く残っているなら、返金条件を先に読む</li>
</ul>
<p>勢いで解約しても返金ゼロなら意味がない。<strong>止めるタイミングまで含めて最適化する</strong>のが正解だ。</p>

<h2>3. クラウド保存や学習履歴の消失に注意する</h2>
<p>動画や音楽系は切っても再加入しやすいが、ツール系は違う。クラウド容量オーバー、編集データの閲覧制限、学習履歴の消失などが起きることがある。</p>
<p>特に確認したいのは以下。</p>
<ul>
  <li>無料プランに戻したあともデータ閲覧ができるか</li>
  <li>ダウンロード済みファイルや保存データが消えないか</li>
  <li>学割や初回特典が再加入時に使えなくならないか</li>
</ul>
<p>必要なら、解約前に書き出しやバックアップを取っておく。</p>

<h2>解約候補を一気に止める手順</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Checklist</p>
  <ul class="copy-feature-list">
    <li>カード明細、App Store、Google Play を並べて一覧化する</li>
    <li>今月使っていないものを先に停止予約する</li>
    <li>年払いとデータ保存が絡むものは個別に確認する</li>
    <li>解約後はクレカ明細で翌月請求が消えたかまで見る</li>
  </ul>
</div>
<p>最後の「請求が消えたか確認する」までやると、止め漏れを防げる。申し込みより解約の方が地味にミスしやすいので、ここは雑にしない方がいい。</p>

<h2>浮いた固定費は支払い導線まで整える</h2>
<p>サブスクを減らせたら、それで終わりではない。残した月額課金をどこから払うかまで整えると、明細管理がかなり楽になる。固定費を1枚のクレカにまとめると、毎月の見直しが一気にしやすくなる。</p>

<h2>まとめ</h2>
<p>サブスク解約前に確認すべきことは、実質3つだけだ。</p>
<ol>
  <li>更新日</li>
  <li>年払いの返金条件</li>
  <li>データや特典の残り方</li>
</ol>
<p>この3つを見てから止めれば、損せず固定費を軽くしやすい。次は、残した固定費をどのクレジットカードでまとめるかを決める段階に入る。</p>
<div class="copy-cta">
  <p class="copy-cta-kicker">Next Step</p>
  <p class="copy-cta-title">残す固定費が決まったら、支払い先を1枚にまとめて管理しやすくする。</p>
  <a href="/posts/credit-card-start-guide" class="copy-link-button">固定費用クレカの選び方を見る</a>
</div>
`;

const eoHikariFitGuideContent = `
<p><strong>「eo光ってよく見るけど、自分に向いてるのか分からない」</strong></p>
<p>そういう人向けに先に結論を言う。<strong>eo光は、関西圏に住んでいて、短期ではなく1年以上は同じ部屋に住む前提の人向け</strong>だ。逆に、すぐ引っ越す人や工事なしで済ませたい人には向かない。</p>

<h2>結論：eo光は「関西で長く住む人」の本命</h2>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Fit / 向いている人</p>
  <ul class="copy-feature-list">
    <li><strong>関西エリア在住</strong>で提供対象に入っている</li>
    <li><strong>1年以上は同じ部屋に住む予定</strong>で、工事の手間を許容できる</li>
    <li><strong>自宅Wi-Fiを毎日使う</strong>。オンライン授業、在宅作業、動画視聴が多い</li>
  </ul>
</div>
<p>この条件に当てはまるなら、工事不要回線より eo光 の方が長期では安定しやすい。通信費は月額だけでなく、<strong>回線の不安定さでストレスが増えるか</strong>まで含めて見るべきだ。</p>

<h2>eo光が向いていない人</h2>
<p>逆に、次の条件なら eo光 を急いで選ぶ必要はない。</p>
<ul>
  <li>半年から1年以内に引っ越す可能性が高い</li>
  <li>賃貸の都合で工事が面倒、あるいは難しい</li>
  <li>自宅回線は最低限でよく、まず早く使い始めたい</li>
</ul>
<p>こういう人は BIGLOBE WiMAX +5G のような工事不要回線の方が合いやすい。つまり eo光 は「誰にでも最強」ではなく、<strong>住む期間とエリアがハマる人に強い回線</strong>だ。</p>

<h2>固定費の観点で eo光 を選ぶメリット</h2>
<p>固定費の見直しで重要なのは、ただ一番安いものを探すことではない。毎月の通信費を、<strong>再契約や再設定の手間が少ない状態に固定する</strong>ことだ。</p>
<p>eo光 を選ぶメリットはここにある。</p>
<ul>
  <li>長く住む前提なら、毎回モバイル回線を比較し直す必要が減る</li>
  <li>自宅の通信環境を安定させやすい</li>
  <li>提供エリアと住む期間が合う人なら、候補としてかなり考えやすい</li>
</ul>
<p>読者目線でも「引っ越し後にまた悩む回数が減る」のはかなり大きい。</p>

<h2>申込前に見るべきポイント</h2>
<p>eo光 を候補に入れるなら、見るべきことは多くない。</p>
<ol>
  <li>提供エリアに入っているか</li>
  <li>住む期間が1年以上になりそうか</li>
  <li>工事ありでも問題ないか</li>
</ol>
<p>ここを確認して問題がなければ、比較で止まる理由はあまりない。逆にこの3つが曖昧なら、先に工事不要回線へ寄せた方がいい。</p>

<h2>まとめ</h2>
<p>eo光 は、関西圏で長く住む人に向く本命回線だ。工事の手間はあるが、その分、長期では自宅ネットを安定させやすい。</p>
<p>まだ迷うなら、最後に切り替え前の確認事項だけ潰してから申し込めばいい。</p>
<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">回線を決める前に、今の契約と住む期間だけは先に確認しておく。</p>
  <a href="/posts/tsushinhi-check-before-switch" class="copy-link-button">通信費の切り替え前チェックを見る</a>
</div>
`;

const gasWindowFitGuideContent = `
<p><strong>「電気とガス、個別に比較するのが面倒」</strong></p>
<p>そう感じる人には、ガス屋の窓口がかなり相性いい。結論から言うと、<strong>ガス屋の窓口は『自分で1社ずつ調べるのが重い人』向け</strong>の導線だ。電気とガスをまとめて見直したい人ほど使いやすい。</p>

<h2>結論：迷っているなら、まず比較窓口を1つ持つ方が早い</h2>
<p>電気・ガスの切り替えで止まりやすいのは、「結局どこから見ればいいか分からない」ことだ。ガス屋の窓口は、その迷いを減らすための受け皿になる。</p>
<div class="copy-box copy-box--accent">
  <p class="copy-eyebrow">Fit / 向いている人</p>
  <ul class="copy-feature-list">
    <li><strong>電気とガスをまとめて見直したい人</strong></li>
    <li><strong>個別比較に時間をかけたくない人</strong></li>
    <li><strong>今の契約が高い気はするけど、どこが安いか分からない人</strong></li>
  </ul>
</div>
<p>このタイプなら、最初から1社に決め打ちするより、窓口型の方が前に進みやすい。</p>

<h2>ガス屋の窓口が刺さる理由</h2>
<p>電力会社やガス会社を個別に見始めると、料金表、エリア条件、セット割、切替手順で一気に面倒になる。若手社会人や一人暮らしだと、ここで止まる人が多い。</p>
<p>ガス屋の窓口の良さは、<strong>比較の入り口を1本にできること</strong>だ。細かいスペックを全部読む前に、まず候補を絞る段階に進みやすい。</p>

<h2>逆に向いていない人</h2>
<p>すでにドコモでんきやアルカナエナジーのように候補が固まっている人は、わざわざ窓口を挟まなくてもいい。自分で比較して、そのまま申し込みまで進める方が早いケースもある。</p>
<ul>
  <li>すでに申込先がほぼ決まっている</li>
  <li>電気だけ、ガスだけなど見直し範囲が限定的</li>
  <li>キャンペーン条件まで自分で細かく比較したい</li>
</ul>
<p>つまり、ガス屋の窓口は「自分で全部決め切れる人」向けではなく、<strong>判断コストを下げたい人向け</strong>だ。</p>

<h2>固定費改善としてはかなり優秀</h2>
<p>光熱費は通信費より優先順位が下がりやすいが、金額インパクトは大きい。しかも切り替えたあとに放置できるので、固定費改善との相性がいい。</p>
<p>その中でもガス屋の窓口は、比較の面倒さで止まりやすい人でも前に進めやすい。電気とガスをまとめて見直したいときに相性がいい。</p>

<h2>申し込む前に確認すること</h2>
<ol>
  <li>今の契約会社と検針票を手元に置く</li>
  <li>住んでいるエリア条件を確認する</li>
  <li>電気だけか、ガスもまとめるかを決める</li>
</ol>
<p>これだけ揃えば、比較の入口としては十分だ。完璧に調べ切ってから動く必要はない。</p>

<h2>まとめ</h2>
<p>ガス屋の窓口は、電気・ガスをまとめて見直したいけど、個別比較で止まりたくない人向けの導線だ。まず比較の入り口を1本にするだけで、光熱費の見直しはかなり進めやすくなる。</p>
<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">窓口を開く前に、今の契約とエリア条件だけは先に確認しておく。</p>
  <a href="/posts/denki-gas-check-before-switch" class="copy-link-button">電気・ガスの切り替え前チェックを見る</a>
</div>
`;

const eposCardFitGuideContent = `
<p><strong>「エポスカードって有名だけど、固定費用の1枚目として本当にあり？」</strong></p>
<p>結論から言うと、<strong>エポスカードは『年会費無料で、持ちすぎずに固定費をまとめたい人』に向く</strong>。特に大学生や若手社会人の1枚目としてはかなり扱いやすい。</p>

<h2>結論：派手な還元率より、持ちやすさを優先するならエポス</h2>
<p>固定費用カードで大事なのは、毎月の支払いを無理なく1枚に寄せられることだ。エポスカードは、年会費無料で維持コストがなく、最初の1枚として説明しやすい。</p>
<div class="copy-box copy-box--forest">
  <p class="copy-eyebrow">Fit / 向いている人</p>
  <ul class="copy-feature-list">
    <li><strong>固定費用の1枚目をシンプルに持ちたい人</strong></li>
    <li><strong>年会費を絶対に払いたくない人</strong></li>
    <li><strong>大学生や若手社会人で、まず1枚運用を始めたい人</strong></li>
  </ul>
</div>

<h2>エポスカードの強み</h2>
<p>エポスカードの良さは、「全部入りで最強」ではなく、<strong>維持しやすくて始めやすい</strong>ことにある。</p>
<ul>
  <li>年会費無料なので放置コストがない</li>
  <li>固定費の支払い先として説明しやすい</li>
  <li>大学生向け記事や新生活導線と相性がいい</li>
  <li>優待や保険面を含めて持つ理由を作りやすい</li>
</ul>
<p>還元率だけを追うと他候補もあるが、「最初の1枚として続けやすいか」で見るとかなり強い。</p>

<h2>向いていない人もいる</h2>
<p>コンビニや飲食店のタッチ決済でポイントを最大化したい人は、三井住友カード（NL）の方が相性がいい。つまりエポスカードは、<strong>還元率を尖らせるカードというより、固定費の土台を作るカード</strong>だ。</p>
<p>派手なポイント獲得より、まずは支払いを1枚にまとめて管理したい人に向く。</p>

<h2>固定費をまとめると何が変わるか</h2>
<p>スマホ代、サブスク、光熱費などをエポスカードに寄せると、明細がまとまって「何にいくら払っているか」が見えやすくなる。固定費改善はここが本体で、ポイントはその副産物だ。</p>
<p>つまり、エポスカードの価値は「高還元カード」より、<strong>固定費を整理する管理カード</strong>として見る方がブレない。</p>

<h2>申込前に確認すること</h2>
<ol>
  <li>年会費無料のカードで十分か</li>
  <li>固定費を1枚に寄せる前提で使うか</li>
  <li>入会後にリボ設定などを必ず確認するか</li>
</ol>
<p>この3つが問題なければ、固定費用の1枚目としてかなり選びやすい。</p>

<h2>まとめ</h2>
<p>エポスカードは、年会費無料で固定費を1枚にまとめたい人向けの実務的なカードだ。尖った還元率ではなく、持ちやすさと管理のしやすさで選ぶなら十分有力候補になる。</p>
<div class="copy-cta">
  <p class="copy-cta-kicker">Next Article</p>
  <p class="copy-cta-title">申し込む前に、年会費と支払い設定だけは先に確認しておく。</p>
  <a href="/posts/credit-card-check-before-apply" class="copy-link-button">クレカ申込前チェックを見る</a>
</div>
`;

export const posts: Post[] = [
  {
    slug: "eo-hikari-fit-guide",
    title:
      "eo光はどんな人向け？関西で長く住む人が自宅ネットを固定する判断軸",
    date: "2026-03-18",
    category: "固定費削減",
    excerpt:
      "eo光が万人向けかではなく、関西圏で長く住む人の本命候補になるかを整理。工事あり回線と工事なし回線の使い分けもまとめた。",
    content: eoHikariFitGuideContent,
    articleType: "比較記事",
    moneyTopic: "通信費",
    refreshCycleDays: 30,
  },
  {
    slug: "gas-window-fit-guide",
    title:
      "ガス屋の窓口はどんな人向け？電気・ガスをまとめて見直したい人の判断軸",
    date: "2026-03-18",
    category: "電力・ガス",
    excerpt:
      "ガス屋の窓口は、自分で1社ずつ比較するのが重い人に向く導線。電気とガスをまとめて見直したい人向けに、使いどころを整理。",
    content: gasWindowFitGuideContent,
    articleType: "比較記事",
    moneyTopic: "電力・ガス",
    refreshCycleDays: 30,
  },
  {
    slug: "epos-card-fit-guide",
    title:
      "エポスカードは固定費用の1枚目に向いてる？年会費無料でまとめる判断軸",
    date: "2026-03-18",
    category: "クレジットカード",
    excerpt:
      "エポスカードが最強かではなく、固定費用の1枚目として持ちやすいかを整理。大学生や若手社会人が管理しやすいカードかをまとめた。",
    content: eposCardFitGuideContent,
    articleType: "比較記事",
    moneyTopic: "クレジットカード",
    refreshCycleDays: 30,
  },
  {
    slug: "subscription-reset-start-guide",
    title:
      "サブスク見直しは何から始める？使っていない月額課金を洗い出す順番を整理",
    date: "2026-03-18",
    category: "サブスク",
    excerpt:
      "サブスクは1件ごとの金額が小さいからこそ放置されやすい。動画、音楽、買い物、ツール系の月額課金を、どの順番で見直せばいいかを整理。",
    content: subscriptionEntryContent,
    articleType: "入口記事",
    moneyTopic: "サブスク",
    refreshCycleDays: 45,
  },
  {
    slug: "subscription-keep-or-cut-guide",
    title:
      "残すサブスクと切るサブスクの判断軸。動画・音楽・買い物系の月額課金を整理",
    date: "2026-03-18",
    category: "サブスク",
    excerpt:
      "全部のサブスクを切ればいいわけではない。動画、音楽、買い物、ツール系に分けて、残すべき課金と削るべき課金の判断軸をまとめた。",
    content: subscriptionComparisonContent,
    articleType: "比較記事",
    moneyTopic: "サブスク",
    refreshCycleDays: 30,
  },
  {
    slug: "subscription-cancel-check-before",
    title:
      "サブスク解約前に確認すること。更新日・年払い・保存データの見落としを防ぐ",
    date: "2026-03-18",
    category: "サブスク",
    excerpt:
      "サブスクは勢いで解約すると、年払いの残期間や保存データで損しやすい。更新日、返金条件、データの残り方の3点だけ確認すれば失敗しにくい。",
    content: subscriptionPreApplyContent,
    articleType: "申込前記事",
    moneyTopic: "サブスク",
    refreshCycleDays: 30,
  },
  {
    slug: "koteihi-go-invest-start-guide",
    title:
      "固定費を下げた後に何をする？浮いたお金で証券口座を作る順番を整理",
    date: "2026-03-16",
    category: "投資",
    excerpt:
      "固定費改善で浮いたお金は、消費に戻すより先に置き場を決めた方がいい。証券口座を作る順番と、投資を始めるタイミングを整理。",
    content: investmentEntryContent,
    articleType: "入口記事",
    moneyTopic: "投資",
    refreshCycleDays: 45,
  },
  {
    slug: "dmm-kabu-fit-guide",
    title:
      "DMM株はどんな人向け？固定費改善の次に証券口座を作る判断軸を整理",
    date: "2026-03-16",
    category: "投資",
    excerpt:
      "DMM株が最強かではなく、いまの自分が口座開設候補として持つべきかを判断するためのガイド。固定費改善後の次の一手として整理。",
    content: investmentComparisonContent,
    articleType: "比較記事",
    moneyTopic: "投資",
    refreshCycleDays: 30,
  },
  {
    slug: "dmm-kabu-check-before-apply",
    title:
      "DMM株の申込前に確認すること。固定費改善後に証券口座を作る前の最終チェック",
    date: "2026-03-16",
    category: "投資",
    excerpt:
      "証券口座は比較のあとで止まりやすい。余剰資金、生活防衛資金、最初の目的の3つだけ確認して、DMM株の口座開設前の不安を減らす。",
    content: investmentPreApplyContent,
    articleType: "申込前記事",
    moneyTopic: "投資",
    refreshCycleDays: 30,
  },
  {
    slug: "denki-gas-start-guide",
    title:
      "電気代・ガス代の見直しはいつやる？通信費の次に着手すべき理由を整理",
    date: "2026-03-15",
    category: "電力・ガス",
    excerpt:
      "電気代とガス代は、通信費の次に見直す価値が高い固定費。比較の入口を作るだけで、毎月の導線整理が進めやすくなる。",
    content: utilityEntryContent,
    articleType: "入口記事",
    moneyTopic: "電力・ガス",
    refreshCycleDays: 45,
  },
  {
    slug: "tsushinhi-minaoshi-start-guide",
    title:
      "通信費の見直しは何から始める？スマホ代と自宅ネット代を削る順番を整理",
    date: "2026-03-15",
    category: "固定費削減",
    excerpt:
      "通信費は固定費の中でも最初に手をつけやすい領域。スマホ代から見直して、そのあと自宅ネット代を見る順番にすると失敗しにくい。",
    content: communicationEntryContent,
    articleType: "入口記事",
    moneyTopic: "通信費",
    refreshCycleDays: 45,
  },
  {
    slug: "kakuyasu-sim-dti-bbexcite-guide",
    title:
      "スマホ代を下げるならどっち？DTI SIMとBB.exciteモバイルを比較して固定費を削る",
    date: "2026-03-15",
    category: "格安SIM",
    excerpt:
      "大手キャリアのまま毎月7,000円前後を払い続けるのは重い。DTI SIMとBB.exciteモバイルを中心に、使い方別に失敗しにくい格安SIMの選び方を整理。",
    content: budgetSimComparisonContent,
    articleType: "比較記事",
    moneyTopic: "通信費",
    refreshCycleDays: 30,
  },
  {
    slug: "hitori-gurashi-net-hikaku",
    title:
      "一人暮らしのネット代はこう見直す。BIGLOBE WiMAX +5G・Fon光・eo光の選び方",
    date: "2026-03-14",
    category: "固定費削減",
    excerpt:
      "工事不要で始めたいのか、長く住む前提で安定回線を選びたいのかで正解は変わる。BIGLOBE WiMAX +5G、Fon光、eo光の使い分けを整理。",
    content: homeInternetContent,
    articleType: "比較記事",
    moneyTopic: "通信費",
    refreshCycleDays: 30,
  },
  {
    slug: "tsushinhi-check-before-switch",
    title:
      "通信費の切り替え前に確認すること。格安SIM・WiMAX・光回線で迷う前の最終チェック",
    date: "2026-03-15",
    category: "固定費削減",
    excerpt:
      "通信費の見直しで止まりやすいのは比較のあと。今の契約、使い方、住む期間の3点だけ確認すれば、格安SIMやWiMAX、光回線の切り替え判断がしやすい。",
    content: communicationPreApplyContent,
    articleType: "申込前記事",
    moneyTopic: "通信費",
    refreshCycleDays: 30,
  },
  {
    slug: "denki-gas-minaoshi-guide",
    title:
      "電気代・ガス代の見直しガイド。ドコモでんき・アルカナエナジー・エルピオでんき・ガス屋の窓口を整理",
    date: "2026-03-13",
    category: "電力・ガス",
    excerpt:
      "後回しにされがちな電気代とガス代は、固定費見直しで効きやすい領域。ドコモでんき、アルカナエナジー、エルピオでんき、ガス屋の窓口の使い分けをまとめた。",
    content: utilitySwitchGuideContent,
    articleType: "比較記事",
    moneyTopic: "電力・ガス",
    refreshCycleDays: 30,
  },
  {
    slug: "denki-gas-check-before-switch",
    title:
      "電気・ガスの切り替え前に確認すること。申し込み前の不安を3つに絞って潰す",
    date: "2026-03-15",
    category: "電力・ガス",
    excerpt:
      "比較記事を読んだあとに止まりやすい「本当に切り替えて大丈夫か」を整理。今の契約、エリア条件、選ぶ導線の3点だけ確認すれば進めやすい。",
    content: utilityPreApplyContent,
    articleType: "申込前記事",
    moneyTopic: "電力・ガス",
    refreshCycleDays: 30,
  },
  {
    slug: "credit-card-start-guide",
    title:
      "固定費をクレカ払いにするなら何を基準に選ぶ？最初の1枚の決め方を整理",
    date: "2026-03-15",
    category: "クレジットカード",
    excerpt:
      "固定費用のクレジットカードは、還元率だけでなく年会費無料と管理のしやすさで選ぶのが正解。最初の1枚を決める軸を整理。",
    content: creditCardEntryContent,
    articleType: "入口記事",
    moneyTopic: "クレジットカード",
    refreshCycleDays: 45,
  },
  {
    slug: "daigakusei-credit-card-3sen",
    title: "大学生におすすめのクレジットカード3選【固定費を払うならこの3枚】",
    date: "2026-03-06",
    category: "クレジットカード",
    excerpt:
      "大学生が最初に持つべきクレジットカードを3枚に厳選して紹介。三井住友カード（NL）・エポスカード・三井ショッピングパークカードの3枚は年会費無料で、固定費の支払いでポイントが貯まる。",
    content: studentCreditCardContent,
    articleType: "比較記事",
    moneyTopic: "クレジットカード",
    refreshCycleDays: 45,
  },
  {
    slug: "credit-card-check-before-apply",
    title:
      "クレジットカード申込前に確認すること。固定費用の1枚目で失敗しないためのチェック",
    date: "2026-03-15",
    category: "クレジットカード",
    excerpt:
      "クレジットカードは比較のあとで失敗しやすい。年会費、支払い方法、枚数、切替対象の4つだけ確認してから申し込むと運用で失敗しにくい。",
    content: creditCardPreApplyContent,
    articleType: "申込前記事",
    moneyTopic: "クレジットカード",
    refreshCycleDays: 30,
  },
  {
    slug: "kozafurikae-yamero-koteihi-cleca",
    title: "【口座振替やめろ】固定費をクレカ1枚にまとめるだけで年間3万円浮く",
    date: "2026-03-05",
    category: "固定費削減",
    excerpt:
      "毎月きっちり引き落とされる固定費、ちゃんと「管理」できてますか？口座から何となく消えていく支払い、いくら払っているか即答できますか？クレカ1枚にまとめるだけで年間数万円のポイントが貯まる仕組みを解説。",
    content: fixedCostCardContent,
    articleType: "入口記事",
    moneyTopic: "支払い導線",
    refreshCycleDays: 45,
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export const articleTypePriority: Record<Post["articleType"], number> = {
  入口記事: 0,
  比較記事: 1,
  申込前記事: 2,
};

const articleTypeLabels: Record<Post["articleType"], string> = {
  入口記事: "Step 1",
  比較記事: "Step 2",
  申込前記事: "Step 3",
};

export function getArticleStepLabel(articleType: Post["articleType"]): string {
  return articleTypeLabels[articleType];
}

export function getTopicJourney(currentPost: Post): Post[] {
  return posts
    .filter((post) => post.moneyTopic === currentPost.moneyTopic)
    .sort((a, b) => {
      const typeDiff =
        articleTypePriority[a.articleType] - articleTypePriority[b.articleType];

      if (typeDiff !== 0) {
        return typeDiff;
      }

      return b.date.localeCompare(a.date);
    });
}

export function getRelatedPosts(currentPost: Post, limit = 2): Post[] {
  return posts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      let score = 0;
      const recencyBonus = Math.max(
        1,
        posts.length - posts.findIndex((item) => item.slug === post.slug),
      );

      if (post.moneyTopic === currentPost.moneyTopic) {
        score += 100;
      }

      if (post.category === currentPost.category) {
        score += 20;
      }

      const currentTypeRank = articleTypePriority[currentPost.articleType];
      const candidateTypeRank = articleTypePriority[post.articleType];
      const distance = Math.abs(currentTypeRank - candidateTypeRank);
      score += Math.max(0, 12 - distance * 4);

      if (candidateTypeRank > currentTypeRank) {
        score += 6;
      }

      score += recencyBonus;

      return { post, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.post);
}

const homeTopicPriority: Post["moneyTopic"][] = [
  "通信費",
  "電力・ガス",
  "クレジットカード",
  "投資",
];

const takeActionByMoneyTopic: Partial<Record<Post["moneyTopic"], PostAction>> = {
  通信費: {
    label: "BIGLOBE WiMAX +5Gを見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4AZ8K3+C08PYQ+B4+2BD44I",
    description: "住む期間や工事の有無が固まっているなら、このまま申込候補を開く。",
    providerName: "BIGLOBE WiMAX +5G",
    external: true,
    affiliate: true,
  },
  "電力・ガス": {
    label: "ガス屋の窓口を開く",
    href: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM",
    description: "まだ迷うなら、比較窓口を1つだけ開いて条件確認から進める。",
    providerName: "ガス屋の窓口",
    external: true,
    affiliate: true,
  },
  クレジットカード: {
    label: "エポスカードを見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4AZ8K3+BMJR1U+38L8+BXQOH",
    description: "固定費用の1枚目を今決めるなら、年会費無料で持ちやすい候補から進める。",
    providerName: "エポスカード",
    external: true,
    affiliate: true,
  },
  投資: {
    label: "DMM FXの詳細を見る",
    href: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7VECQA+1WP2+6F9M9",
    description: "固定費改善後の余剰資金を運用するなら、まず口座を開いて動ける状態にする。",
    providerName: "DMM FX",
    external: true,
    affiliate: true,
  },
  サブスク: {
    label: "固定費用クレカの選び方を見る",
    href: "/posts/credit-card-start-guide",
    description: "残した月額課金を1枚にまとめて、明細管理とポイント回収を同時に進める。",
  },
};

export function getPriorityEntryPosts(limit = 4): Post[] {
  return homeTopicPriority
    .map((topic) =>
      posts.find(
        (post) => post.moneyTopic === topic && post.articleType === "入口記事",
      ),
    )
    .filter((post): post is Post => Boolean(post))
    .slice(0, limit);
}

export function getFeaturedPost(): Post | undefined {
  return getPriorityEntryPosts(1)[0] ?? posts[0];
}

export function sortPostsForReadingFlow(postsToSort: Post[]): Post[] {
  const topicPriorityMap = new Map(
    homeTopicPriority.map((topic, index) => [topic, index]),
  );

  return [...postsToSort].sort((a, b) => {
    const typeDiff =
      articleTypePriority[a.articleType] - articleTypePriority[b.articleType];

    if (typeDiff !== 0) {
      return typeDiff;
    }

    const topicDiff =
      (topicPriorityMap.get(a.moneyTopic) ?? homeTopicPriority.length) -
      (topicPriorityMap.get(b.moneyTopic) ?? homeTopicPriority.length);

    if (topicDiff !== 0) {
      return topicDiff;
    }

    return b.date.localeCompare(a.date);
  });
}

export function sortPostsForRevenueFlow(postsToSort: Post[]): Post[] {
  return [...postsToSort].sort((a, b) => {
    const offerA = getPrimaryOfferForPost(a);
    const offerB = getPrimaryOfferForPost(b);
    const stageScoreA =
      a.articleType === "申込前記事" ? 120 : a.articleType === "比較記事" ? 80 : 30;
    const stageScoreB =
      b.articleType === "申込前記事" ? 120 : b.articleType === "比較記事" ? 80 : 30;
    const scoreA =
      stageScoreA +
      getOfferAnnualValueAmount(offerA?.annualValue ?? "0円") / 1000;
    const scoreB =
      stageScoreB +
      getOfferAnnualValueAmount(offerB?.annualValue ?? "0円") / 1000;

    if (scoreA !== scoreB) {
      return scoreB - scoreA;
    }

    return b.date.localeCompare(a.date);
  });
}

export function getNextJourneyPost(currentPost: Post): Post | undefined {
  const journeyPosts = getTopicJourney(currentPost);
  const currentIndex = journeyPosts.findIndex(
    (post) => post.slug === currentPost.slug,
  );

  if (currentIndex === -1) {
    return undefined;
  }

  return journeyPosts[currentIndex + 1];
}

export function getPostPrimaryAction(post: Post): PostAction | undefined {
  if (post.slug === "kozafurikae-yamero-koteihi-cleca") {
    return {
      label: "クレジットカード比較を見る",
      href: "/posts/daigakusei-credit-card-3sen",
      description: "固定費用のカード候補を3枚まで絞って、そのまま次の判断に進む。",
    };
  }

  const nextJourneyPost = getNextJourneyPost(post);
  const primaryOffer = getPrimaryOfferForPost(post);

  if (post.articleType === "入口記事" && nextJourneyPost) {
    const actionLabel =
      nextJourneyPost.articleType === "比較記事"
        ? "比較記事へ進む"
        : nextJourneyPost.articleType === "申込前記事"
          ? "申込前チェックへ進む"
          : "次の記事へ進む";

    return {
      label: actionLabel,
      href: `/posts/${nextJourneyPost.slug}`,
      description: nextJourneyPost.title,
    };
  }

  if (primaryOffer) {
    return {
      label: primaryOffer.ctaLabel,
      href: primaryOffer.ctaHref,
      description: primaryOffer.keyBenefit,
      providerName: primaryOffer.provider,
      external: primaryOffer.isExternal,
      affiliate: primaryOffer.isAffiliate,
    };
  }

  if (nextJourneyPost) {
    const actionLabel =
      nextJourneyPost.articleType === "比較記事"
        ? "比較記事へ進む"
        : nextJourneyPost.articleType === "申込前記事"
          ? "申込前チェックへ進む"
          : "次の記事へ進む";

    return {
      label: actionLabel,
      href: `/posts/${nextJourneyPost.slug}`,
      description: nextJourneyPost.title,
    };
  }

  return takeActionByMoneyTopic[post.moneyTopic];
}
