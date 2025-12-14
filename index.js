#!/usr/bin/env node

const readline = require("readline");
const fs = require("fs");
const path = require("path");

// for all sections
const intro = require("./intro");
const skills = require("./sections/skills.js");
const projects = require("./sections/project.js");
const education = require("./sections/education.js");
const experience = require("./sections/experience.js");
const contact = require("./sections/contact.js");
const experiences = require("./sections/experience.js");

const sectionDir = path.join(__dirname, "sections");

const sections = fs.readdirSync(sectionDir).filter(file => file.endsWith(".js")).reduce((acc, file) => {
    const name = file.replace(".js", "");
    acc[name] = require(`./sections/${file}`);
    return acc;
}, {});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Resume CLI> "
});

intro();
rl.prompt();

rl.on("line", (input) => {
    const command = input.trim().toLowerCase();

    if (!command) return rl.prompt();

    if (command === "exit" || command === "quit") {
        rl.close();
        return;
    }

    if (command === "help") {
        console.log("\nAvailable commands:\n");

        const commandList = Object.keys(sections).join(" | ");
        console.log(commandList + " | exit/quit\n");

        rl.prompt();
        return;
    }
    else if (sections[command]) {
        sections[command]();
    } else {
        console.log(`Unknown command: ${command}`);
    }
    rl.prompt();
});

rl.on("close", () => {
    console.log("\n");
    console.log("\n===========================================");
    console.log("Exiting Resume CLI. Goodbye!");
    console.log("Thank you for visiting my interactive resume.");
    console.log("Have a great day!\n");
    console.log("===========================================\n");
    process.exit(0);
});