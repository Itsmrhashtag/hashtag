const commands = {
    help: () => `
<span class="output-highlight">Available Commands:</span>
<table class="table-output">
  <tr><td>help</td><td>Shows this list of commands.</td></tr>
  <tr><td>neofetch</td><td>Displays a summary about me.</td></tr>
  <tr><td>ls</td><td>List files and directories.</td></tr>
  <tr><td>cd [dir]</td><td>Change directory. Use '..' to go up or '/' for root.</td></tr>
  <tr><td>cat [file]</td><td>Display file content.</td></tr>
  <tr><td>code [file]</td><td>Opens a file in the code viewer.</td></tr>
  <tr><td>scene</td><td>Control the 3D background. Try 'scene --theme matrix'.</td></tr>
  <tr><td>clear</td><td>Clears the terminal.</td></tr>
</table>
`,
    neofetch: () => commands.cat(['about.md'], ['home', 'user']), // Alias for cat about.md

    ls: (args, currentPath) => {
        const pathObject = getPathObject(currentPath);
        if (!pathObject || pathObject.type !== 'directory') {
            return `<span class="output-error">ls: cannot access '${currentPath.join('/')}': No such file or directory</span>`;
        }
        let output = '';
        const items = Object.keys(pathObject.children);
        items.forEach(item => {
            const itemType = pathObject.children[item].type;
            if (itemType === 'directory') {
                output += `<span class="output-highlight">${item}</span>\n`;
            } else {
                output += `${item}\n`;
            }
        });
        return output;
    },

    cd: (args, currentPath) => {
        if (!args[0] || args[0] === '~') { // 'cd' or 'cd ~' goes to home
            while (currentPath.length > 2) currentPath.pop();
        } else if (args[0] === '/') { // 'cd /' goes to root
             while (currentPath.length > 0) currentPath.pop();
        } else if (args[0] === '..') {
            if (currentPath.length > 0) currentPath.pop();
        } else {
            const currentDir = getPathObject(currentPath);
            if (currentDir.children && currentDir.children[args[0]] && currentDir.children[args[0]].type === 'directory') {
                currentPath.push(args[0]);
            } else {
                return `<span class="output-error">cd: no such file or directory: ${args[0]}</span>`;
            }
        }
        updatePrompt();
        return "";
    },

    cat: (args, currentPath) => {
        if (!args[0]) return "Usage: cat [filename]";
        const file = getFile(args[0], currentPath);
        return file ? file.content : `<span class="output-error">cat: ${args[0]}: No such file or directory</span>`;
    },

    code: (args, currentPath) => {
        if (!args[0]) return "Usage: code [filename]";
        const file = getFile(args[0], currentPath);
        if (file) {
            openCodeViewer(args[0], file.content);
            return `Opening ${args[0]}...`;
        }
        return `<span class="output-error">code: ${args[0]}: No such file or directory</span>`;
    },

    scene: (args) => {
        if (args[0] === '--theme' && args[1]) {
            return window.threeJSControl.switchScene(args[1]);
        } else if (args[0] === '--config') {
            return window.threeJSControl.updateConfig(args.slice(1));
        }
        return `Usage: scene [--theme name] [--config property value]`;
    },

    clear: () => {
        document.getElementById('terminal-output').innerHTML = '';
        return "";
    },
};