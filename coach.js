/* Coach: talks to Claude from inside the app. Needs the user's own Anthropic API key,
   which is kept only in this browser's localStorage (never in backups). */
var COACH = (function () {
  var KEYK = 'ql-coach-key';
  var MODELS = [
    ['claude-sonnet-5-5', 'Sonnet 5.5 (balanced, default)'],
    ['claude-opus-5-5', 'Opus 5.5 (deepest, costs more)'],
    ['claude-haiku-5-5', 'Haiku 5.5 (fast, cheapest)']
  ];
  var QUICK = [
    ['Plan my week', 'Look at my goals and calendar and build me a realistic plan for this week with times.'],
    ['I feel stuck', 'I feel stuck. Ask me what you need to know, then give me the one next step to take today.'],
    ['Review my habits', 'Review my habits and streaks. What is working, what is weak, and what would you change?'],
    ['Level up my career', 'Give me concrete real-life steps this month to move forward in my career.'],
    ['Lock me in', 'I need to focus. Give me a short, hard push and the first 10-minute action.']
  ];

  function getKey() { try { return localStorage.getItem(KEYK) || ''; } catch (e) { return ''; } }
  function setKey(k) { try { if (k) localStorage.setItem(KEYK, k); else localStorage.removeItem(KEYK); } catch (e) {} }

  function clip(s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /* ctx comes from app.js: {today,name,level,bosses,skills,quests,events,journal} */
  function context(ctx) {
    var L = [];
    L.push('Today: ' + ctx.today + '. Hero: ' + ctx.name + ', level ' + ctx.level + ' of 99, ' + ctx.bosses + ' of 9 bosses defeated.');
    L.push('Skill levels: ' + ctx.skills.map(function (s) { return s.n + ' ' + s.lv; }).join(', ') + '.');
    L.push('Active goals and quests:');
    if (!ctx.quests.length) L.push('- none yet');
    ctx.quests.forEach(function (q) {
      L.push('- [' + q.kind + '] ' + clip(q.title, 80) + ' (' + q.skills.join('+') + ')' +
        (q.streak >= 2 ? ', streak ' + q.streak : '') + (q.done ? ', done this period' : '') +
        (q.due ? ', due ' + q.due : '') + (q.steps ? ', steps ' + q.steps : ''));
    });
    if (ctx.events.length) {
      L.push('Upcoming events:');
      ctx.events.forEach(function (e) { L.push('- ' + e.date + (e.time ? ' ' + e.time : '') + ' ' + clip(e.title, 60)); });
    }
    if (ctx.journal && ctx.journal.length) {
      L.push('Recent journal entries (the user chose to share these):');
      ctx.journal.forEach(function (j) { L.push('- ' + j.date + ' mood ' + j.mood + '/5: ' + clip(j.text, 300)); });
    } else if (ctx.moodAvg) {
      L.push('Average mood over recent journal entries: ' + ctx.moodAvg + '/5.');
    }
    return L.join('\n');
  }

  function systemPrompt(ctx, about) {
    return 'You are the coach inside Life Questlog, a personal-growth RPG app. Act as a direct mentor and coworker.\n' +
      '- Be short and concrete. Default to under 150 words unless asked for a full plan.\n' +
      '- Give real-life steps: what to do, when, for how long. Do not talk about XP or game mechanics unless asked.\n' +
      '- Do not flatter or just agree. If the plan is unrealistic, too vague or avoids the hard part, say so plainly and offer a better one.\n' +
      '- When you need information, ask one sharp question.\n' +
      '- Use plain text. No headers. Short lists only when they help.\n' +
      '- To propose a goal the app can add, put it on its own line in exactly this format: Quest: <title> | <daily, weekly, monthly, yearly, main or side> | <skills from Body, Mind, Craft, Career, Spirit, comma separated>\n' +
      '- You are not a doctor, lawyer or therapist. For health, legal or mental-health problems, say so and point to a professional.\n\n' +
      (about ? 'About the user (written by them):\n' + clip(about, 1200) + '\n\n' : '') +
      'Their current app data:\n' + context(ctx);
  }

  /* messages: [{r:'user'|'assistant', t:string}] */
  function send(ctx, about, messages, model) {
    var key = getKey();
    if (!key) return Promise.reject({ code: 'nokey', message: 'Add your API key first.' });
    var body = {
      model: model || MODELS[0][0],
      max_tokens: 1000,
      system: systemPrompt(ctx, about),
      messages: messages.slice(-20).map(function (m) { return { role: m.r, content: m.t }; })
    };
    return fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (d) {
        if (!res.ok) {
          var m = (d && d.error && d.error.message) || ('Request failed (' + res.status + ').');
          if (res.status === 401) m = 'Claude rejected the API key. Check it in the coach settings.';
          else if (res.status === 429) m = 'Rate limit reached. Wait a minute and try again.';
          else if (res.status === 400 && /credit/i.test(m)) m = 'Your Anthropic account has no credit left. Add credit in the Anthropic Console.';
          throw { code: res.status, message: m };
        }
        var txt = (d.content || []).filter(function (c) { return c.type === 'text'; }).map(function (c) { return c.text; }).join('\n').trim();
        if (!txt) throw { code: 'empty', message: 'Claude sent an empty answer. Try again.' };
        return txt;
      });
    }, function () { throw { code: 'net', message: 'Cannot reach Claude. Check your connection and try again.' }; });
  }

  /* Pull "Quest: title | kind | skills" lines out of an answer */
  function parseQuests(text) {
    var out = [], re = /^\s*Quest:\s*(.+?)\s*\|\s*(daily|weekly|monthly|yearly|main|side)\s*(?:\|\s*(.*))?$/gim, m;
    while ((m = re.exec(text))) {
      out.push({ title: clip(m[1].replace(/[*_`]/g, ''), 80), kind: m[2].toLowerCase(), skills: (m[3] || '').split(/[,+&]/).map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean) });
    }
    return out;
  }

  /* For people without an API key: one block to paste into a chat in the Claude app */
  function paste(ctx, about, question) {
    return systemPrompt(ctx, about) + '\n\nMy question:\n' + question;
  }

  return { MODELS: MODELS, QUICK: QUICK, getKey: getKey, setKey: setKey, send: send, parseQuests: parseQuests, paste: paste, context: context };
})();
