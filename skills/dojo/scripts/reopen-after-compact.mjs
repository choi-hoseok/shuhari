#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const SKILLS = fileURLToPath(new URL("../..", import.meta.url));
const LOADED = "Base directory for this skill: ";
const DOJO_LOADED = new RegExp(`^${LOADED}.+/skills/dojo\\n`);

const skillFiles = fs
	.readdirSync(SKILLS, { recursive: true })
	.filter((file) => file.endsWith(".md") && !file.includes("node_modules") && file !== path.join("dojo", "SKILL.md"))
	.map((file) => path.join(SKILLS, file));

const namesFileInItsFolder = (input, file) => input.includes(file.split(path.sep).slice(-2).join("/"));

const namesFileAndSkillsDir = (input, file) =>
	path.basename(file) !== "SKILL.md" && input.includes("/skills/") && input.includes(`/${path.basename(file)}`);

const scan = async (transcript) => {
	let dojoLoaded = false;
	const opened = new Set();
	for await (const line of readline.createInterface({ input: fs.createReadStream(transcript) })) {
		if (!line.includes(LOADED) && !line.includes(".md")) continue;
		let entry;
		try {
			entry = JSON.parse(line);
		} catch {
			continue;
		}
		if (entry.isSidechain || !Array.isArray(entry.message?.content)) continue;
		for (const block of entry.message.content) {
			if (entry.type === "user" && block.type === "text" && DOJO_LOADED.test(block.text)) dojoLoaded = true;
			if (entry.type !== "assistant" || block.type !== "tool_use" || !["Read", "Bash"].includes(block.name)) continue;
			const input = JSON.stringify(block.input);
			for (const file of skillFiles) {
				if (!namesFileInItsFolder(input, file) && !namesFileAndSkillsDir(input, file)) continue;
				opened.delete(file);
				opened.add(file);
			}
		}
	}
	return { dojoLoaded, opened };
};

const { transcript_path: transcript } = JSON.parse(fs.readFileSync(0, "utf8"));
if (!fs.existsSync(transcript)) process.exit(0);

const { dojoLoaded, opened } = await scan(transcript);
if (!dojoLoaded) process.exit(0);

console.log("This chat was running `/dojo` before compaction. It still is.");
if (opened.size > 0) {
	console.log(
		[
			"",
			"The files below were open, most recently opened last, and compaction dropped their contents. Reopen the ones the current task uses before your next step, then continue the playbook from the step you were on.",
			"",
			...[...opened].map((file) => `- ${file}`),
		].join("\n"),
	);
}
console.log("\nFor a new task, match a playbook from the `/dojo` list and open that playbook first.");
