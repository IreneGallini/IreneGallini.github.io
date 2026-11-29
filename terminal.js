/* terminal.js — terminal mode logic. Depends on `about` and `projects` from script.js */

var TERM = (function () {
  'use strict';

  /* Header copied from TEXT.md; portrait copied from asciiportrait.txt. */
  const LOGO = String.raw`
          ✦                     ✧
    ____                   
   /  _/_______  ____  ___ 
 ✧ / // ___/ _ \/ __ \/ _ \
 _/ // /  /  __/ / / /  __/   ✦
/___/_/   \___/_/ /_/\___/ 
                        ✦`;

  var PORTRAIT = String.raw`
                                                                 
                              ==+=====                           
                          -=====-::...:::-:                      
                        --===-====-::.:::==--=                   
                      -::---::::---==-=+=:::::--                 
                    --::::::::::::::=+@@@=:::::--                
                   :::.......::--::=#@@@@@=:::::::               
                   ...      ..-=::-#@@@@@@@-:::::---             
                  ...       :-:.:=@@@@@@@@@@:::::---             
                  :.     ::*#**++#@@@@@@@@@@+.....:--            
                 .:    .+**%*+*##*#@@@@@@@@@@*... .:-:           
                 :.    :*#%%*==:=*+#@@@@%##@@@@:....:::          
                ::.  .:-*#@@@@@@@@%%@@@@*+=+#@@++  .:-.          
                -:.  =-+*%%@@@@@@@@@@@@@@@@@%@@++: .---          
               :-:. **#+*%%@@@@@**%%@@@@@@@@@@@+=. .--:          
              .:-:..: ..###%%%%%%#*++**@@%@@@@@@+. ::--          
               .-::.-  .+#%@@#++#%@@@@@@@%@@@@@@-  .::::         
               :-::.... .#%@@@@***#%%%#%@@*%@@@@*  ..:::         
                --:....  =#%@@@@@%%%%%%*#@@@@@  -..::::.         
                --:.. .  -+*%@@@@@@@@@@@@@@@@-  :.:---:          
                --:..    -==+*#@@@@@@@@@@@@*    .::-=--          
               ---:..    .+++++++**%@@@@@%. ... .:.:-::          
              ----:..    .+****++++*******  ....::::=::          
              ---::..    .+#*******###%@@+.:...:::::-:::         
             -=-:::..    .*%%%%%%@@@@@@@%=:::. ::::::::.         
            --:::::..    -*%@@@@@@@@@@@@*-::. ..:::---:.         
          -=:..::::..  .-*#%@@@@@@@@@@@@*-:.:....::--:::         
       ---:..:----::.--*%@@%@@@@@@@@@@@@#=-.....  .:::.....      
    .:::....::----=*#%%@@@@@@@@@@@@@@@@@@%+=---===+-......:::.   
 --::::::....+#%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@+..........:::. 
::::::::.:::..=@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#=.............::::
....::::::.:::.:+#@@@@@@@@@@@@@@@@@@@@@@@@*+-..................::
.:...::::::..:::::..:+**#%@@@@@@%##*++-:........................:
.....:.:::.:::......:...........................................:
.........:::::.:...............................::::::...........:`;

  var MENU = ['experience', 'projects', 'skills', 'contact'];

  var history      = [];
  var historyIndex = 0;
  var menuIndex    = 0;
  var hasBooted    = false;

  // Ordered project keys (matches display order 1…N)
  var projectKeys = Object.keys(projects);

  var COMMANDS = ['about', 'experience', 'projects', 'skills', 'certifications', 'contact', 'open', 'home',
                  'clear', 'help', 'web', 'whoami', 'ls', 'exit'];

  /* ── helpers ─────────────────────────────────────── */

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function outEl()   { return document.getElementById('term-output'); }
  function inputEl() { return document.getElementById('term-input'); }

  function isTouch() {
    return window.matchMedia('(pointer: coarse)').matches;
  }

  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // Touch devices would pop the on-screen keyboard over the content.
  function focusInput() {
    if (!isTouch()) inputEl().focus();
  }

  function appendLine(html, cls) {
    var div = document.createElement('div');
    div.className = 't-line' + (cls ? ' ' + cls : '');
    div.innerHTML = html;
    outEl().appendChild(div);
    return div;
  }

  function blank() { appendLine('&nbsp;'); }

  /* ── welcome screen ──────────────────────────────── */

  function logoHtml() {
    return esc(LOGO.replace(/^\n/, '')).replace(/[✦✧]/g, function (s) {
      return "<span class='t-spark'>" + s + '</span>';
    });
  }

  function portraitHtml() {
    return PORTRAIT.replace(/^\n/, '').split('\n').map(function (line) {
      return "<span class='t-portrait-line'>" + esc(line) + '</span>';
    }).join('');
  }

  function menuHtml() {
    return MENU.map(function (cmd, i) {
      var label = cmd.charAt(0).toUpperCase() + cmd.slice(1);
      return "<button type='button' class='t-menu-item' data-i='" + i + "' onclick=\"TERM.run('" + cmd + "')\">" +
        "<span class='t-menu-mark' aria-hidden='true'>✦</span>" + label + '</button>';
    }).join('');
  }

  function renderMenu() {
    document.querySelectorAll('.t-menu-item').forEach(function (item) {
      item.classList.toggle('selected', Number(item.dataset.i) === menuIndex);
    });
  }

  function welcomeEl() {
    var el = document.createElement('div');
    el.className = 't-welcome';
    el.innerHTML =
      "<pre class='t-portrait' role='img' aria-label='ASCII portrait of Irene Gallini'>" + portraitHtml() + '</pre>' +
      "<div class='t-side'>" +
        "<pre class='t-logo' role='img' aria-label='Irene'>" + logoHtml() + '</pre>' +
        "<div class='t-intro'>" +
          about.map(function (para) { return '<p>' + esc(para) + '</p>'; }).join('') +
          "<div class='t-menu'>" + menuHtml() + '</div>' +
        '</div>' +
      '</div>' +
      "<p class='t-hint'>[← → to select · enter to open · or type 'help']</p>";
    outEl().appendChild(el);
    renderMenu();
    return el;
  }

  // Prints the portrait line by line, then the header and the text beside it.
  function boot() {
    var el = welcomeEl();
    if (reducedMotion()) return;

    var parts = Array.prototype.slice.call(el.querySelectorAll('.t-portrait-line'));
    parts.push(el.querySelector('.t-logo'), el.querySelector('.t-intro'), el.querySelector('.t-hint'));
    parts.forEach(function (part) { part.classList.add('t-unprinted'); });

    var i = 0;
    (function printNext() {
      if (i === parts.length) return;
      parts[i++].classList.remove('t-unprinted');
      setTimeout(printNext, 16);
    }());
  }

  /* ── command runner ──────────────────────────────── */

  function echoCmd(raw) {
    return appendLine(
      "<span class='t-prompt-label'>irene@portfolio:~$</span> " +
      "<span class='t-typed'>" + esc(raw) + '</span>',
      't-echo'
    );
  }

  function remember(raw) {
    if (history[history.length - 1] !== raw) history.push(raw);
    historyIndex = history.length;
  }

  // Shows the command at the top of the output, or as far up as the output allows.
  function scrollToEl(el) {
    outEl().scrollTop = el.offsetTop;
  }

  function run(raw) {
    raw = String(raw).trim();
    if (!raw) return;

    remember(raw);

    var parts = raw.toLowerCase().split(/\s+/);
    var name  = parts[0];

    if (name === 'clear') {
      outEl().innerHTML = '';
      focusInput();
      return;
    }

    var echo = echoCmd(raw);

    switch (name) {
      case 'help':     cmdHelp();     break;
      case 'about':
      case 'whoami':   cmdAbout();    break;
      case 'experience': cmdExperience(); break;
      case 'projects': cmdProjects(); break;
      case 'skills':   cmdSkills();   break;
      case 'certifications': cmdCertifications(); break;
      case 'contact':  cmdContact();  break;
      case 'ls':       cmdLs();       break;
      case 'open':     cmdOpen(parts[1]); break;
      case 'home':
        blank();
        scrollToEl(welcomeEl());
        focusInput();
        return;
      case 'web':
      case 'exit':
        setMode('web');
        return;
      default:
        appendLine('command not found: ' + esc(name) + ". Type 'help' to see what's available.");
    }
    blank();
    scrollToEl(echo);
    focusInput();
  }

  /* ── commands ────────────────────────────────────── */

  function cmdHelp() {
    blank();
    [
      ['about',    'who I am'],
      ['experience', 'experience and education'],
      ['projects', 'list all projects'],
      ['open <n>', 'view a project by number'],
      ['skills',   'technical skills'],
      ['certifications', 'courses completed'],
      ['contact',  'contact info'],
      ['home',     'show the welcome screen'],
      ['clear',    'clear the terminal'],
      ['web',      'switch to the web view'],
    ].forEach(function (row) {
      appendLine(
        "<span class='t-label'>" + esc(row[0]) + '</span><span>' + esc(row[1]) + '</span>',
        't-row'
      );
    });
  }

  function cmdAbout() {
    about.forEach(function (para) {
      blank();
      appendLine(esc(para), 't-prose');
    });
  }

  function cmdLs() {
    appendLine('about  experience  projects/  skills  certifications  contact');
  }

  function cmdProjects() {
    blank();
    projectKeys.forEach(function (key, i) {
      var p    = projects[key];
      var n    = i + 1;
      var tags = p.tags.slice(0, 3).join(', ') + (p.tags.length > 3 ? '…' : '');
      var row  = document.createElement('button');
      row.type = 'button';
      row.className = 't-proj-row';
      row.innerHTML =
        "<span class='t-idx'>" + n + '</span>' +
        '<span>' + esc(p.title) + " <span class='t-dim'>" + esc(tags) + '</span></span>';
      row.addEventListener('click', function () { run('open ' + n); });
      outEl().appendChild(row);
    });
    blank();
    appendLine("click a row or type 'open &lt;n&gt;'", 't-dim');
  }

  function cmdExperience() {
    blank();
    experience.forEach(function (e) {
      appendLine(
        "<span class='t-label'>" + esc(e.when) + '</span>' +
        "<span><span class='t-head'>" + esc(e.role) + '</span>' + (e.org ? ' · ' + esc(e.org) : '') + '<br>' + esc(e.desc) + '</span>',
        't-row t-entry'
      );
    });
    appendLine(
      "<span class='t-label'>Education</span>" +
      "<span><span class='t-head'>" + esc(education.degree) + '</span><br>' + esc(education.school) + '</span>',
      't-row t-entry'
    );
  }

  function cmdSkills() {
    blank();
    skills.forEach(function (s) {
      appendLine(
        "<span class='t-label'>" + esc(s.group) + '</span><span>' + esc(s.items.join(' · ')) + '</span>',
        't-row'
      );
    });
  }

  function cmdCertifications() {
    blank();
    certifications.forEach(function (c) {
      appendLine(
        "<span class='t-label'>" + esc(c.org) + '</span>' +
        "<span><span class='t-head'>" + esc(c.name) + '</span><br>' + esc(c.desc) +
        (c.link ? "<br><a class='t-link' href='" + esc(c.link.href) + "' target='_blank' rel='noopener'>" + esc(c.link.label) + '</a>' : '') +
        '</span>',
        't-row t-entry'
      );
    });
  }

  function cmdContact() {
    blank();
    contact.forEach(function (c) {
      var target = c.href.indexOf('mailto:') === 0 ? '' : " target='_blank' rel='noopener'";
      appendLine(
        "<span class='t-label'>" + esc(c.label) + '</span>' +
        "<a class='t-link' href='" + c.href + "'" + target + '>' + esc(c.text) + '</a>',
        't-row'
      );
    });
  }

  function cmdOpen(arg) {
    var n   = parseInt(arg, 10);
    var key = projectKeys[n - 1];
    if (!key) {
      appendLine('open: choose a number from 1 to ' + projectKeys.length + ". Type 'projects' to see the list.");
      return;
    }
    var p   = projects[key];
    var sep = '─'.repeat(44);

    blank();
    appendLine(sep, 't-dim t-rule');
    appendLine(n + '. ' + esc(p.title), 't-head');
    appendLine(esc(p.meta), 't-dim');
    appendLine(sep, 't-dim t-rule');
    blank();
    p.desc.split('\n\n').forEach(function (para) {
      appendLine(esc(para), 't-prose');
      blank();
    });
    appendLine("<span class='t-dim'>tags:</span> " + esc(p.tags.join(', ')));
    blank();
    p.links.forEach(function (link) {
      appendLine(
        "<span class='t-label'>" + esc(link.label) + '</span>' +
        "<a class='t-link' href='" + esc(link.href) + "' target='_blank' rel='noopener'>" +
        esc(link.href.replace(/^https?:\/\//, '')) + '</a>',
        't-row'
      );
    });
    if (p.collab) {
      blank();
      appendLine(esc(p.collab), 't-prose');
    }
  }

  /* ── mode control ────────────────────────────────── */

  function setMode(mode) {
    var termView = document.getElementById('terminal-view');
    var webView  = document.getElementById('web-view');
    var btn      = document.getElementById('mode-toggle');

    if (mode === 'terminal') {
      termView.classList.remove('hidden');
      webView.classList.add('hidden');
      btn.textContent = '[ web view ]';
      btn.classList.remove('web-mode');
      termView.querySelector('.term-titlebar').appendChild(btn);
      if (!hasBooted) { hasBooted = true; boot(); }
      focusInput();
    } else {
      termView.classList.add('hidden');
      webView.classList.remove('hidden');
      btn.textContent = '[ terminal ]';
      btn.classList.add('web-mode');
      webView.querySelector('.nav-inner').appendChild(btn);
    }

    localStorage.setItem('portfolioMode', mode);
  }

  function toggleMode() {
    var current = localStorage.getItem('portfolioMode') || 'terminal';
    setMode(current === 'terminal' ? 'web' : 'terminal');
  }

  /* ── keyboard ────────────────────────────────────── */

  function recall(step) {
    var input = inputEl();
    historyIndex = Math.max(0, Math.min(history.length, historyIndex + step));
    input.value = history[historyIndex] || '';
    setTimeout(function () {
      input.setSelectionRange(input.value.length, input.value.length);
    }, 0);
  }

  function complete() {
    var input = inputEl();
    var value = input.value.toLowerCase();
    var matches = COMMANDS.filter(function (cmd) { return cmd.indexOf(value) === 0; });
    if (matches.length === 1) input.value = matches[0] + ' ';
  }

  /* ── init ────────────────────────────────────────── */

  function init() {
    var input = inputEl();

    input.addEventListener('keydown', function (e) {
      var empty = input.value === '';

      if (e.key === 'Enter') {
        var val = input.value;
        input.value = '';
        run(empty ? MENU[menuIndex] : val);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        recall(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        recall(1);
      } else if (e.key === 'Tab' && !empty) {
        e.preventDefault();
        complete();
      } else if (empty && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        menuIndex = (menuIndex + (e.key === 'ArrowRight' ? 1 : MENU.length - 1)) % MENU.length;
        renderMenu();
      }
    });

    outEl().addEventListener('click', function (e) {
      // Leave text selectable: only refocus when nothing was selected.
      if (!e.target.closest('a, button') && !String(window.getSelection())) {
        focusInput();
      }
    });

    var saved = localStorage.getItem('portfolioMode') || 'terminal';
    setMode(saved);
  }

  /* ── public API ──────────────────────────────────── */
  return { init: init, toggleMode: toggleMode, run: run };
}());

TERM.init();
