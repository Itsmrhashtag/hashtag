// --- Globals & DOM Elements ---
const output = document.getElementById('terminal-output');
const input = document.getElementById('terminal-input');
const promptEl = document.getElementById('prompt');
const autocompleteHint = document.getElementById('autocomplete-hint');
let currentPath = ['home', 'user']; // Start at the correct user home
let commandHistory = [];
let historyIndex = -1;

// --- Utility Functions ---
function getPathObject(path) {
    let current = filesystem;
    // This loop navigates through the filesystem object based on the path array
    for (const part of path) {
        if (current.children && current.children[part]) {
            current = current.children[part];
        } else {
            return null; // Path does not exist
        }
    }
    return current;
}

function getFile(filename, path) {
    const currentDir = getPathObject(path);
    // Checks if the file exists at the current path
    if (currentDir && currentDir.children && currentDir.children[filename] && currentDir.children[filename].type === 'file') {
        return currentDir.children[filename];
    }
    return null;
}

function updatePrompt() {
    let pathString = '~';
    if (currentPath.length > 2) {
        pathString = `~/${currentPath.slice(2).join('/')}`;
    } else if (currentPath.length < 2) {
        pathString = `/${currentPath.join('/')}`;
    }
    promptEl.textContent = `user@pushpraj.dev:${pathString}$`;
    autocompleteHint.style.left = `${promptEl.offsetWidth + 10}px`;
}

function printToTerminal(html) {
    output.innerHTML += `<div>${html}</div>`;
    // Delay scroll to allow content to render, ensuring view stays at the bottom
    setTimeout(() => {
        output.scrollTop = output.scrollHeight;
    }, 10);
}

// --- Code Viewer Modal ---
const codeViewer = document.getElementById('code-viewer');
const codeViewerTitle = codeViewer.querySelector('.title');
const codeViewerContent = codeViewer.querySelector('code');
const closeBtn = codeViewer.querySelector('.close-btn');

function openCodeViewer(filename, content) {
    let displayPath = `~/${currentPath.slice(2).join('/')}/${filename}`;
    codeViewerTitle.textContent = displayPath;
    codeViewerContent.textContent = content;
    hljs.highlightElement(codeViewerContent); // Apply syntax highlighting
    codeViewer.classList.remove('hidden');
}
closeBtn.addEventListener('click', () => codeViewer.classList.add('hidden'));

// --- Command & Input Handling ---
function handleCommand(command) {
    let [cmd, ...args] = command.trim().split(' ');
    cmd = cmd.toLowerCase();

    // Special handler for sudo
    if (cmd === 'sudo') {
        printToTerminal('User is not in the sudoers file. This incident will be reported.');
        return;
    }

    if (commands[cmd]) {
        const response = commands[cmd](args, currentPath);
        if (response) printToTerminal(response);
    } else {
        printToTerminal(`<span class="output-error">Command not found: ${cmd}. Type 'help'.</span>`);
    }
}

// --- Autocomplete Logic ---
function handleAutocomplete() {
    const text = input.value;
    if (!text) {
        autocompleteHint.textContent = '';
        return;
    }
    // Suggestions can come from commands or items in the current directory
    const currentDir = getPathObject(currentPath);
    const possibleItems = [...Object.keys(commands), ...Object.keys(currentDir.children || {})];
    const match = possibleItems.find(item => item.startsWith(text));

    if (match && match !== text) {
        autocompleteHint.textContent = match;
    } else {
        autocompleteHint.textContent = '';
    }
}

// --- Event Listeners ---
input.addEventListener('keydown', (e) => {
    // Handle Enter key to execute commands
    if (e.key === 'Enter') {
        const command = input.value;
        printToTerminal(`<span class="prompt">${promptEl.textContent}</span> ${command}`);
        if (command.trim()) {
            commandHistory.unshift(command); // Add to history
            historyIndex = -1; // Reset history index
            handleCommand(command);
        }
        input.value = '';
        autocompleteHint.textContent = '';
    } 
    // Handle Arrow keys for command history
    else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            input.value = commandHistory[historyIndex];
            autocompleteHint.textContent = '';
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            input.value = commandHistory[historyIndex];
        } else {
            historyIndex = -1;
            input.value = '';
        }
        autocompleteHint.textContent = '';
    } 
    // Handle Tab key for autocomplete
    else if (e.key === 'Tab') {
        e.preventDefault();
        if (autocompleteHint.textContent) {
            input.value = autocompleteHint.textContent;
            autocompleteHint.textContent = '';
        }
    }
});

// Update autocomplete hint on every input change
input.addEventListener('input', handleAutocomplete);

// Refocus the input whenever the user clicks on the terminal body
document.body.addEventListener('click', () => input.focus());


// --- Initial Load ---
updatePrompt();
// Print the welcome message from the README file
printToTerminal(filesystem.children.home.children.user.children['README.md'].content);


// --- INTEGRATION WITH MAIN PORTFOLIO SITE ---
// This new section allows the terminal to be controlled by the main page.

// This function simulates a user typing and entering a command.
// It can handle multiple commands separated by semicolons.
function executeCommandFromURL(command) {
    const commandsToRun = command.split(';');

    let i = 0;
    function runNextCommand() {
        if (i < commandsToRun.length) {
            const cmd = commandsToRun[i].trim();
            if (cmd) {
                 // Print the command to the terminal as if the user typed it
                 printToTerminal(`<span class="prompt">${promptEl.textContent}</span> ${cmd}`);
                 // Execute the command logic
                 handleCommand(cmd);
            }
            i++;
            // A short delay gives a nice "automated typing" feel
            setTimeout(runNextCommand, 200); 
        }
    }
    runNextCommand();
}

// This runs when the iframe containing the terminal has finished loading.
window.addEventListener('load', () => {
    // Check for URL parameters (e.g., ?command=cd projects)
    const params = new URLSearchParams(window.location.search);
    const commandToRun = params.get('command');

    if (commandToRun) {
        // A timeout ensures the initial welcome message displays first.
        setTimeout(() => executeCommandFromURL(commandToRun), 500);
    }
});