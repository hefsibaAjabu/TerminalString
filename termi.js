// PROGRAM 3: Text Styling Demo
console.log("\n=== PROGRAM 3: Text Styling Demo ===\n");
function program3_textStyling() {
  const bold = '\x1b[1m';
  const dim = '\x1b[2m';
  const italic = '\x1b[3m';
  const underline = '\x1b[4m';
  const reset = '\x1b[0m';
  const magenta = '\x1b[35m'; // New accent color

  console.log(`${bold}${magenta}This is BOLD MAGENTA${reset}`);
  console.log(`${dim}This is DIM text${reset}`);
  console.log(`${italic}This is ITALIC text${reset}`);
  console.log(`${underline}This is UNDERLINED text${reset}`);
  
  // Combine styles
  const cyanBold = '\x1b[36m\x1b[1m';
  console.log(`${cyanBold}This is BOLD and CYAN${reset}`);
}
program3_textStyling();

// PROGRAM 4: Background Colors
console.log("\n=== PROGRAM 4: Background Colors ===\n");
function program4_backgrounds() {
  const bgMagenta = '\x1b[45m';
  const bgCyan = '\x1b[46m';
  const bgWhite = '\x1b[47m';
  const bgBlack = '\x1b[40m';
  const white = '\x1b[37m';
  const black = '\x1b[30m';
  const reset = '\x1b[0m';
  
  console.log(`${bgMagenta}${white} Magenta Background ${reset}`);
  console.log(`${bgCyan}${black} Cyan Background    ${reset}`);
  console.log(`${bgWhite}${black} White Background   ${reset}`);
  console.log(`${bgBlack}${white} Black Background   ${reset}`);
}
program4_backgrounds();

// PROGRAM 5: Menu System
console.log("\n=== PROGRAM 5: Menu System ===\n");
function program5_menuSystem() {
  const purple = '\x1b[35m';
  const yellow = '\x1b[33m';
  const cyan = '\x1b[36m';
  const bold = '\x1b[1m';
  const reset = '\x1b[0m';
  
  console.log(`${purple}${bold}◈━━━━━━━━━━━━━━━━━━━━━━━━━━━━◈${reset}`);
  console.log(`${purple}${bold}┃      NEON DASHBOARD        ┃${reset}`);
  console.log(`${purple}${bold}◈━━━━━━━━━━━━━━━━━━━━━━━━━━━━◈${reset}`);
  console.log(`${cyan}A.${reset} Enter Galaxy`);
  console.log(`${cyan}B.${reset} Ship Config`);
  console.log(`${cyan}C.${reset} Star Maps`);
  console.log(`${yellow}D.${reset} Warp Out (Exit)`);
}
program5_menuSystem();

// PROGRAM 6: Progress Bar
console.log("\n=== PROGRAM 6: Progress Bar ===\n");
async function program6_progressBar() {
  const magenta = '\x1b[35m';
  const reset = '\x1b[0m';
  
  function showProgress(percent, label) {
    const filled = Math.floor(percent / 2);
    const empty = 50 - filled;
    // Using a different character for the bar
    const bar = '-'.repeat(filled) + '-'.repeat(empty);
    process.stdout.write(`\r${magenta}${bar}${reset} ${percent}% - ${label}`);
  }
  
  console.log("Syncing with satellite...");
  for (let i = 0; i <= 100; i += 10) {
    showProgress(i, "Uploading...");
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  console.log("\n* Sync complete!");
}
program6_progressBar();

// PROGRAM 7: Status Messages
console.log("\n=== PROGRAM 7: Status Messages ===\n");
function program7_statusMessages() {
  const cyan = '\x1b[36m';
  const magenta = '\x1b[35m';
  const yellow = '\x1b[33m';
  const reset = '\x1b[0m';
  
  function status(message, type) {
    const symbols = {
      success: `${cyan}$OK{reset}`,
      error: `${magenta}✖${reset}`,
      pending: `${yellow}...${reset}`
    };
    console.log(`${symbols[type]} ${message}`);
  }
  
  status("Mainframe online", "success");
  status("Neural link active", "success");
  status("Calculating vectors", "pending");
  status("Shields depleted", "error");
  status("Oxygen low", "error");
}
program7_statusMessages();

// PROGRAM 8: Timestamp Logger
console.log("\n=== PROGRAM 8: Timestamp Logger ===\n");
function program8_timestampLogger() {
  const brightBlue = '\x1b[94m';
  const yellow = '\x1b[33m';
  const reset = '\x1b[0m';
  
  function log(message) {
    const time = new Date().toLocaleTimeString();
    console.log(`${brightBlue}>> ${time}${reset} | ${yellow}${message}${reset}`);
  }
  
  log("System boot initiated");
  log("Scanning peripherals");
  log("Handshake successful");
}
program8_timestampLogger();

// PROGRAM 9: Error Handler
console.log("\n=== PROGRAM 9: Error Handler ===\n");
function program9_errorHandler() {
  const magenta = '\x1b[35m';
  const cyan = '\x1b[36m';
  const bold = '\x1b[1m';
  const reset = '\x1b[0m';
  
  function handleError(errorType, message, details) {
    console.log(`\n${magenta}${bold}CRITICAL:${reset} ${errorType}`);
    console.log(`${cyan}Msg:${reset} ${message}`);
    if (details) {
      console.log(`${cyan}Loc:${reset} ${details}`);
    }
  }
  
  handleError("MemoryLeak", "Heap overflow detected", "Sector 7G");
  handleError("AuthError", "Biometric mismatch", "Terminal A");
}
program9_errorHandler();

// PROGRAM 10: Table Display
console.log("\n=== PROGRAM 10: Table Display ===\n");
function program10_tableDisplay() {
  const purple = '\x1b[35m';
  const cyan = '\x1b[36m';
  const white = '\x1b[37m';
  const bold = '\x1b[1m';
  const reset = '\x1b[0m';
  
  const users = [
    { id: 101, name: "Neo", status: "Online" },
    { id: 102, name: "Trinity", status: "Online" },
    { id: 103, name: "Cypher", status: "Offline" }
  ];
  
  console.log(`${purple}${bold}************************${reset}`);
  console.log(`${purple}${bold}ID      User          Status${reset}`);
  console.log(`${purple}${bold}──────  ────────────  ────────${reset}`);
  
  users.forEach(user => {
    const statusColor = user.status === "Online" ? cyan : white;
    console.log(`${user.id.toString().padEnd(8)}${user.name.padEnd(14)}${statusColor}${user.status}${reset}`);
  });
}
program10_tableDisplay();

// PROGRAM 11: Loading Animation
console.log("\n=== PROGRAM 11: Loading Animation ===\n");
async function program11_loadingAnimation() {
  const yellow = '\x1b[33m';
  const reset = '\x1b[0m';
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let i = 0;
  
  const interval = setInterval(() => {
    process.stdout.write(`\r${yellow}${frames[i]}${reset} Decrypting data...`);
    i = (i + 1) % frames.length;
  }, 80);
  
  setTimeout(() => {
    clearInterval(interval);
    process.stdout.write('\r* Decryption Complete!    \n');
  }, 2000);
}
program11_loadingAnimation();

// PROGRAM 12: Diff Viewer
console.log("\n=== PROGRAM 12: Diff Viewer ===\n");
function program12_diffViewer() {
  const cyan = '\x1b[36m';
  const magenta = '\x1b[35m';
  const reset = '\x1b[0m';
  
  function showDiff(oldLines, newLines) {
    console.log("Update Summary:");
    oldLines.forEach(line => console.log(`${magenta}REMOVE ${line}${reset}`));
    newLines.forEach(line => console.log(`${cyan}ADD    ${line}${reset}`));
  }
  
  showDiff(["old_version = 1.0"], ["new_version = 2.0", "patch = 'neon'"]);
}
program12_diffViewer();

// PROGRAM 13: Colored JSON
console.log("\n=== PROGRAM 13: Colored JSON ===\n");
function program13_coloredJSON() {
  const purple = '\x1b[35m';
  const yellow = '\x1b[33m';
  const cyan = '\x1b[36m';
  const reset = '\x1b[0m';
  
  const data = { app: "CyberTerminal", version: 3, secure: true };
  
  console.log(`${purple}{${reset}`);
  console.log(`  ${cyan}"app"${reset}: ${yellow}"${data.app}"${reset},`);
  console.log(`  ${cyan}"version"${reset}: ${yellow}${data.version}${reset},`);
  console.log(`  ${cyan}"secure"${reset}: ${yellow}${data.secure}${reset}`);
  console.log(`${purple}}${reset}`);
}
program13_coloredJSON();

// PROGRAM 14: Box Messages
console.log("\n=== PROGRAM 14: Box Messages ===\n");
function program14_boxMessages() {
  const yellow = '\x1b[33m';
  const bold = '\x1b[1m';
  const reset = '\x1b[0m';
  
  function box(message, color = yellow) {
    const line = '═'.repeat(message.length + 2);
    console.log(`${color}${bold}╔${line}╗${reset}`);
    console.log(`${color}${bold}║${reset} ${message} ${color}${bold}║${reset}`);
    console.log(`${color}${bold}╚${line}╝${reset}`);
  }
  
  box("ENCRYPTED CHANNEL OPEN");
  console.log();
  box("SIGNAL STRENGTH: HIGH", '\x1b[36m');
}
program14_boxMessages();

// PROGRAM 15: Complete Logger Class
console.log("\n=== PROGRAM 15: Complete Logger Class ===\n");
function program15_completeLogger() {
  class Logger {
    static colors = {
      reset: '\x1b[0m',
      time: '\x1b[94m',
      error: '\x1b[35m', // Magenta
      success: '\x1b[36m', // Cyan
      warn: '\x1b[33m', // Yellow
      info: '\x1b[37m', // White
      debug: '\x1b[90m'  // Gray
    };
    
    static timestamp() {
      return new Date().toLocaleTimeString();
    }
    
    static log(level, color, message) {
      console.log(`${this.colors.time}[${this.timestamp()}]${this.colors.reset} ${color} ${level}:${this.colors.reset} ${message}`);
    }
    
    static info(msg) { this.log('INFO', this.colors.info, msg); }
    static success(msg) { this.log('OKAY', this.colors.success, msg); }
    static warn(msg) { this.log('WARN', this.colors.warn, msg); }
    static error(msg) { this.log('FAIL', this.colors.error, msg); }
  }
  
  Logger.info("Core initialized");
  Logger.success("Network tethered");
  Logger.warn("Latency spike detected");
  Logger.error("Connection severed");
}
program15_completeLogger();

console.log("\n\n" + "*".repeat(15));
console.log("NEON THEME APPLIED!");
console.log("*".repeat(15) + "\n");