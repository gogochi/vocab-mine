const concepts = {
  "imperative": {
    "label": "祈使句與 Let’s",
    "rule": "先找是命令還是邀約。用 Be quiet.、Don’t run. 或 Let’s wash our hands.；邀約的否定是 Let’s not run.叫對方名字時，名字後面加逗號。",
    "example": "Sandy, be nice to your friends."
  },
  "progressive": {
    "label": "正在做的動作：be ＋ V-ing",
    "rule": "先按主詞選 am、is、are，再把動作寫成 -ing。兩個動作並列可以共用 be，但兩個動詞都要變成 -ing。",
    "example": "Rita is singing and dancing. → What is Rita doing?"
  },
  "timeprep": {
    "label": "時間介系詞與 this、every",
    "rule": "時刻前用 at，特定星期或日期前用 on，月份前用 in。this、next、last、every 開頭的時間片語可直接使用。",
    "example": "The show starts at seven on Friday. → The show starts at seven this Friday."
  },
  "pronoun": {
    "label": "代名詞：主格、受格與所有格",
    "rule": "先圈出代替的人或物，再看句中位置。主詞用 they，動詞或介系詞後用 them，名詞前表所有用 their。turn 和 off 之間也能放受格。",
    "example": "Where are the phones? They’re here. Please turn them off."
  },
  "phrases": {
    "label": "單字搭配與介系詞",
    "rule": "把前後的字一起記。等人是 wait for someone，排隊是 wait in line，看某物是 look at something；用工具時可用 with。",
    "example": "We’re waiting in line for the bus."
  },
  "reading": {
    "label": "閱讀：同時核對題目的條件",
    "rule": "圈出題目指定的人、時間或地點，再回題文找同時符合的活動。票價題要多核對人數。",
    "example": "Two tickets at $250 each cost $500."
  },
  "word": {
    "label": "單字、拼寫與慣用語",
    "rule": "用上下文決定意思，再檢查詞形。band 是樂團，reporter 是記者；careful 的字尾只有一個 l。",
    "example": "The reporter is writing about the band."
  },
  "tag": {
    "label": "祈使句的附加問句",
    "rule": "分清楚在邀大家一起行動，還是在請對方做事。Let’s 搭配 shall we；請對方幫忙可用 will you；熱情邀請可用 won’t you。",
    "example": "Let’s go, shall we? Please open the door, will you?"
  },
  "connect": {
    "label": "用 and、or 串連動作",
    "rule": "指令後接 and 表示照做的結果，接 or 可以表示否則。用否定句同時禁止或否定兩個動作時，常用 or 串連。",
    "example": "Don’t eat or drink here. Hurry up, or we’ll be late."
  },
  "timequestion": {
    "label": "問時間、星期與日期",
    "rule": "回答是幾點，問 What time；是星期幾，問 What day；是幾月幾日，問 What’s the date。問活動何時舉行可用 When。",
    "example": "What day is it? It’s Friday. When is the concert? It’s this Friday."
  },
  "clock": {
    "label": "報時、整點與上下午",
    "rule": "past 是過了幾分，to 是離下一個整點還差幾分。正午是 12 p.m.，午夜是 12 a.m.",
    "example": "7:45 is a quarter to eight. 8:15 is a quarter past eight."
  },
  "agree": {
    "label": "主詞與 be 動詞的一致",
    "rule": "先找主詞再選 be。I 用 am；單數用 is；you 和複數用 are。or 連接兩個主詞時，留意最靠近動詞的主詞。",
    "example": "I am not sure. Everyone is ready."
  },
  "can": {
    "label": "can 的問答與原形動詞",
    "rule": "can 與 can’t 後面都接原形。問 Can I ...? 時，用 You can 回答；問 Can we ...? 時，先看回答者是否也在這一群人裡。",
    "example": "Can she dance? Yes, she can. She can’t sing."
  },
  "short": {
    "label": "簡答中省略重複的動作",
    "rule": "上一句用 be 加 -ing 時，下一句可以只保留 be。先檢查主詞及肯定、否定，再決定要留下哪個字。",
    "example": "Amy is reading. Her brother is, too. Ben isn’t."
  }
};

export function englishReview(runs, byId, escape) {
  const groups = new Map();
  let attempts = 0;
  for (const run of Object.values(runs)) {
    for (const [id, a] of Object.entries(run.responses)) {
      const q = byId.get(id);
      if (q?.sub !== "english" || !q.concept || typeof a.ok !== "boolean") continue;
      if (!Number.isInteger(a.choice) && !a.value?.trim()) continue;
      attempts++;
      if (a.ok) continue;
      if (!groups.has(q.concept)) groups.set(q.concept, { total: 0, questions: new Set() });
      const group = groups.get(q.concept);
      group.total++;
      group.questions.add(q);
    }
  }
  const repeated = [...groups].filter(([, g]) => g.total >= 2)
    .sort(([, a], [, b]) => b.total - a.total || b.questions.size - a.questions.size);
  const card = (key, group) => {
    const { label, rule, example } = concepts[key];
    const evidence = group ? `<p><b>答錯 ${group.total} 次，涉及 ${group.questions.size} 題</b></p>
      <details><summary>查看對應題目</summary><ul>${[...group.questions].map(q =>
        `<li>${escape(q.unit)} · 第 ${escape(q.number)} 題<br>${escape(q.prompt)}</li>`).join("")}</ul></details>` : "";
    return `<article class="review-detail"><h3>${label}</h3>${evidence}<p>${rule}</p><p lang="en"><b>${example}</b></p></article>`;
  };
  const summary = repeated.length ? repeated.map(([k,g]) => card(k,g)).join("") :
    `<p>${attempts ? "目前這個瀏覽器沒有累計答錯兩次的英文考點。" : "這個瀏覽器還沒有已作答的英文紀錄。"}</p>`;
  const common = ["imperative","progressive","timeprep","pronoun","phrases","reading"]
    .filter(k => !repeated.some(([found]) => found === k));
  return `<section class="frame"><h1>英文複習重點</h1>
    <h2>我的重複錯題概念</h2>
    <p>依這個瀏覽器的英文作答紀錄，將每題按主要考點歸類。同一考點答錯兩次就列出；跳過的題目不計。重練答對後仍可回顧過去的錯誤。</p>
    ${summary}${common.length ? `<h2>L3、L4 考前速看</h2>${common.map(k=>card(k)).join("")}` : ""}</section>`;
}
