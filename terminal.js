/**
 * RIVER INTERACTIVE TERMINAL CLI LOGIC
 * Supports commands: help, about, skills, projects, clear, contact, theme, cat resume.md
 */

document.addEventListener('DOMContentLoaded', () => {
  const terminalInput = document.getElementById('terminal-input');
  const terminalHistory = document.getElementById('terminal-history');
  const terminalBody = document.getElementById('terminal-body');
  const terminalClearBtn = document.getElementById('terminal-clear-btn');

  // Command History tracking for arrow keys
  const commandHistoryList = [];
  let historyIndex = -1;

  if (!terminalInput) return;

  // Initial terminal focus
  terminalInput.focus();
  // Refocus input if click inside terminal body
  terminalBody.addEventListener('click', (e) => {
    if (e.target !== terminalClearBtn && !terminalClearBtn.contains(e.target)) {
      terminalInput.focus();
    }
  });

  // Clear button click listener
  terminalClearBtn.addEventListener('click', () => {
    executeCommand('clear');
  });

  // Input key listener
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value.trim();
      if (command.length > 0) {
        commandHistoryList.push(command);
        historyIndex = commandHistoryList.length;
      }
      executeCommand(command);
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistoryList[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistoryList.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistoryList[historyIndex];
      } else {
        historyIndex = commandHistoryList.length;
        terminalInput.value = '';
      }
    }
  });

  function executeCommand(rawCmd) {
    const cmdNormalized = rawCmd.toLowerCase().trim();
    
    // Add command to output log
    appendOutputLine(`visitor@msyamil.dev:~$ ${rawCmd}`, 'terminal-prompt');

    if (cmdNormalized === '') {
      scrollToBottom();
      return;
    }

    // Command parser routing
    switch(cmdNormalized) {
      case 'help':
        showHelp();
        break;
      case 'about':
        showAbout();
        break;
      case 'skills':
        showSkills();
        break;
      case 'projects':
        showProjects();
        break;
      case 'contact':
        showContact();
        break;
      case 'clear':
        clearConsole();
        break;
      case 'theme':
        toggleThemeConsole();
        break;
      case 'cat resume.md':
      case 'cat resume':
        showResume();
        break;
      default:
        appendOutputLine(`Command not found: '${rawCmd}'. Type <span class="term-highlight">help</span> for a list of valid commands.`, 'terminal-line text-danger');
    }
    
    scrollToBottom();
  }

  function appendOutputLine(content, className = 'terminal-line') {
    const line = document.createElement('div');
    line.className = className;
    line.innerHTML = content;
    terminalHistory.appendChild(line);
  }

  function scrollToBottom() {
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function clearConsole() {
    terminalHistory.innerHTML = '';
  }

  function showHelp() {
    const helpText = `
Available Commands:
  <span class="term-highlight">about</span>          - Short overview of who I am
  <span class="term-highlight">skills</span>         - Print out technical stack matrix
  <span class="term-highlight">projects</span>       - View featured architecture case studies
  <span class="term-highlight">contact</span>        - Show contact endpoints & coordinates
  <span class="term-highlight">cat resume.md</span>  - Print professional CV details
  <span class="term-highlight">theme</span>          - Toggle between Cyber Dark and Clean Light themes
  <span class="term-highlight">clear</span>          - Clear terminal history buffer
    `;
    appendOutputLine(helpText.trim().replace(/\n/g, '<br>'));
  }

  function showAbout() {
    const aboutText = `
<span class="term-secondary">Bio Profile:</span>
  Muhammad Syamil adalah mahasiswa Sistem Informasi (Semester 5) di STT Terpadu Nurul Fikri
  yang memiliki minat mendalam di dunia IT, khususnya pengembangan web (Front-End & Full Stack) 
  serta pemanfaatan AI. Berpengalaman sebagai Software Engineer Intern di PT Wide Technologies Indonesia.

<span class="term-secondary">Core Focus:</span>
  - Front-End & Full-Stack Web Development
  - AI & LLM System Integration
  - Logical & Analytical Problem Solving
    `;
    appendOutputLine(aboutText.trim().replace(/\n/g, '<br>'));
  }

  function showSkills() {
    const skillsText = `
<span class="term-secondary">Technical Capability Matrix:</span>
<table class="terminal-table">
  <thead>
    <tr>
      <th>Layer / Category</th>
      <th>Technologies / Tools</th>
      <th>Level</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Frontend</td>
      <td>HTML, CSS, Javascript, TailwindCSS, Bootstrap</td>
      <td>Advanced (85%)</td>
    </tr>
    <tr>
      <td>Backend</td>
      <td>PHP, Laravel, MySQL</td>
      <td>Advanced (85%)</td>
    </tr>
    <tr>
      <td>Data & Tools</td>
      <td>Git/Github, Python, Streamlit, Ms. Word, Ms. Excel, Power BI</td>
      <td>Advanced (80%)</td>
    </tr>
  </tbody>
</table>
    `;
    appendOutputLine(skillsText.trim());
  }

  function showProjects() {
    const projText = `
<span class="term-secondary">Featured Portfolios:</span>
  1. [CINEMATCH] Interactive Movie Recommendation & Biometric Login
     - Tech: Laravel, Tailwind, MySQL, AHP-SAW
     - Status: Live Production (https://cinematch.free.nf/)

  2. [SITAROP] Interactive Learning & Handwriting Validation for PAUD/TK
     - Tech: Laravel, Tailwind, MySQL, Canvas API
     - Status: Live Production (http://sitarop.rf.gd/login)

  3. [GENAI BLACK BOX TESTING] Autonomous QA Agent using Vision LLM & Playwright
     - Tech: Streamlit, Python, Playwright, Gemini & GPT API
     - Status: Live Production (https://msyamil-jksi-py-app-aftado.streamlit.app/)

*Note: Type '<span class="term-highlight">about</span>' or scroll down to the "Selected Projects" section of the page to inspect visual system designs and details.*
    `;
    appendOutputLine(projText.trim().replace(/\n/g, '<br>'));
  }

  function showContact() {
    const contactText = `
<span class="term-secondary">Transmission Channels:</span>
  Email:     Muhammadsyamil2306@gmail.com
  GitHub:    https://github.com/MSyamil
  LinkedIn:  https://www.linkedin.com/in/muhammad-syamil-1ba104423/
  Instagram: https://www.instagram.com/syaforsumbul/
  Location:  Bogor, Jawa Barat
    `;
    appendOutputLine(contactText.trim().replace(/\n/g, '<br>'));
  }

  function toggleThemeConsole() {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.click();
      const currentTheme = document.body.classList.contains('theme-light') ? 'Clean Light' : 'Cyber Dark';
      appendOutputLine(`Theme toggled to: <span class="term-highlight">${currentTheme}</span>`);
    } else {
      appendOutputLine(`Error: Theme controller script offline.`, 'terminal-line text-danger');
    }
  }

  function showResume() {
    const resumeText = `
# CV - MUHAMMAD SYAMIL
-----------------------------------------
FRONT-END & FULL-STACK WEB DEVELOPER
Location: Bogor, ID | Email: Muhammadsyamil2306@gmail.com

## EDUCATION & FORMAL TRAINING
* **STT Terpadu Nurul Fikri** (2022 - Sekarang)
  - Mahasiswa Sistem Informasi (Saat ini Semester 5).
  - Fokus pada rekayasa perangkat lunak, pemrograman web, dan integrasi kecerdasan buatan.

## PROFESSIONAL EXPERIENCE
* **Software Engineer Intern** @ PT Wide Technologies Indonesia (Jan - Jul 2023)
  - Membantu mengembangkan aplikasi internal perusahaan selama 4 bulan.
  - Membangun profile website untuk Wide Edu selama 2 bulan terakhir.

## FEATURED PROJECTS
* **Cinematch** (Laravel, Tailwind, MySQL)
  - Aplikasi rekomendasi film menggunakan algoritma AHP-SAW dan mendukung biometric login.
* **SITAROP** (Laravel, Tailwind, MySQL, Canvas API)
  - Aplikasi belajar menulis dan berhitung interaktif untuk anak PAUD/TK.
* **GenAI Black Box Testing** (Streamlit, Python, Playwright, Vision LLMs)
  - Agent otomatisasi pengujian web mandiri berbasis Vision LLM.
    `;
    appendOutputLine(resumeText.trim().replace(/\n/g, '<br>'));
  }
});
