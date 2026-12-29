import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { expect, test } from "bun:test";

const script = join(import.meta.dir, "reopen-after-compact.mjs");
const pluginRoot = resolve(import.meta.dir, "../../..");
const skills = join(pluginRoot, "skills");
const feature = join(skills, "dojo/playbooks/feature.md");
const refactoring = join(skills, "dojo/playbooks/refactoring.md");
const proveItWorks = join(skills, "principle-prove-it-works/SKILL.md");

const loadDojo = (skillsDir = skills) => ({
	type: "user",
	isMeta: true,
	isSidechain: false,
	message: { content: [{ type: "text", text: `Base directory for this skill: ${skillsDir}/dojo\n\n# Dojo\n` }] },
});
const toolUse = (name: string, input: object) => ({
	type: "assistant",
	isSidechain: false,
	message: { content: [{ type: "tool_use", name, input }] },
});
const read = (file: string) => toolUse("Read", { file_path: file });
const bash = (command: string) => toolUse("Bash", { command });

const inTempDir = <T>(run: (directory: string) => T) => {
	const directory = realpathSync(mkdtempSync(join(tmpdir(), "reopen-after-compact-test-")));
	try {
		return run(directory);
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
};

const runHook = (entries: (object | string)[], command = ["node", script], options = {}) =>
	inTempDir((directory) => {
		const transcript = join(directory, "transcript.jsonl");
		writeFileSync(
			transcript,
			entries.map((entry) => (typeof entry === "string" ? entry : JSON.stringify(entry))).join("\n"),
		);
		const result = spawnSync(command[0], command.slice(1), {
			encoding: "utf8",
			input: JSON.stringify({ source: "compact", transcript_path: transcript }),
			...options,
		});
		expect(result.stderr).toBe("");
		expect(result.status).toBe(0);
		return result.stdout;
	});

const listedFiles = (stdout: string) =>
	stdout
		.split("\n")
		.filter((line) => line.startsWith("- "))
		.map((line) => line.slice(2));

test("lists files opened by Read and by Bash, because compaction drops both", () => {
	const stdout = runHook([loadDojo(), read(feature), bash(`cat ${proveItWorks}`)]);
	expect(listedFiles(stdout)).toEqual([feature, proveItWorks]);
});

test("lists a file whose folder sits in a shell variable, because the command never spells out folder/file", () => {
	const stdout = runHook([loadDojo("/other/skills"), bash("P=/other/skills/dojo/playbooks; cat $P/feature.md")]);
	expect(listedFiles(stdout)).toEqual([feature]);
});

test("keeps the first playbook after more than six opens, because playbooks open before the principles", () => {
	const principles = [
		"attack-the-premise",
		"boundary-discipline",
		"build-the-lever",
		"fix-root-causes",
		"laziness-protocol",
		"model-the-domain",
		"prove-it-works",
	].map((name) => join(skills, `principle-${name}/SKILL.md`));
	const stdout = runHook([loadDojo(), read(feature), ...principles.map(read)]);
	expect(listedFiles(stdout)).toEqual([feature, ...principles]);
});

test("moves a reopened file to the end, so the last path is the one in use", () => {
	const stdout = runHook([loadDojo(), read(feature), read(refactoring), read(feature)]);
	expect(listedFiles(stdout)).toEqual([refactoring, feature]);
});

test("lists files that exist now when the recorded plugin directory, with a space in it, is gone", () => {
	const gone = "/no such place/plugin/skills";
	const stdout = runHook([
		loadDojo(gone),
		read(`${gone}/dojo/playbooks/feature.md`),
		read(`${gone}/principle-prove-it-works/SKILL.md`),
	]);
	expect(listedFiles(stdout)).toEqual([feature, proveItWorks]);
});

test("keeps earlier opens when dojo is loaded again, because a rerun may continue the same task", () => {
	const stdout = runHook([loadDojo(), read(feature), loadDojo(), read(proveItWorks)]);
	expect(listedFiles(stdout)).toEqual([feature, proveItWorks]);
});

test("stays silent when dojo was never loaded, because other chats compact too", () => {
	expect(runHook([{ type: "user", message: { content: "Run /dojo" } }, read(feature)])).toBe("");
});

test("stays silent when the transcript is missing, so the hook never breaks a session", () => {
	const result = spawnSync("node", [script], {
		encoding: "utf8",
		input: JSON.stringify({ source: "compact", transcript_path: "/no such place/transcript.jsonl" }),
	});
	expect(result.status).toBe(0);
	expect(result.stdout).toBe("");
});

test("ignores sidechain opens, because a subagent's files were never in this chat", () => {
	const stdout = runHook([loadDojo(), read(feature), { ...read(refactoring), isSidechain: true }]);
	expect(listedFiles(stdout)).toEqual([feature]);
});

test("ignores api-request-blob records, because they repeat opens and would reorder the list", () => {
	const blob = { type: "api-request-blob", message: read(refactoring).message };
	const stdout = runHook([loadDojo(), read(feature), blob]);
	expect(listedFiles(stdout)).toEqual([feature]);
});

test("skips a half-written line, so one bad record does not lose the list", () => {
	const stdout = runHook([loadDojo(), read(feature), JSON.stringify(read(refactoring)).slice(0, -5)]);
	expect(listedFiles(stdout)).toEqual([feature]);
});

test("leaves out the dojo body, because compaction restores it", () => {
	const stdout = runHook([loadDojo(), read(join(skills, "dojo/SKILL.md")), read(feature)]);
	expect(listedFiles(stdout)).toEqual([feature]);
});

test("still prints the reminder when nothing was opened, because the next task needs a playbook", () => {
	const stdout = runHook([loadDojo()]);
	expect(stdout).toContain("/dojo");
	expect(listedFiles(stdout)).toEqual([]);
});

test("ignores markdown in node_modules, because dojo installs its dependencies beside this script", () => {
	inTempDir((root) => {
		const scripts = join(root, "skills/dojo/scripts");
		const dependency = join(scripts, "node_modules/dependency");
		mkdirSync(dependency, { recursive: true });
		writeFileSync(join(dependency, "README.md"), "");
		const copy = join(scripts, "reopen-after-compact.mjs");
		cpSync(script, copy);
		const stdout = runHook([loadDojo(), bash("ls /other/skills/dojo; cat /project/README.md")], ["node", copy]);
		expect(stdout).not.toBe("");
		expect(listedFiles(stdout)).toEqual([]);
	});
});

test("the compact hook command lists the files, so the wiring reaches the script", () => {
	const { hooks } = JSON.parse(readFileSync(join(pluginRoot, "hooks/hooks.json"), "utf8"));
	const compact = hooks.SessionStart.find(({ matcher }: { matcher: string }) => matcher === "compact");
	const stdout = runHook([loadDojo(), read(feature)], ["sh", "-c", compact.hooks[0].command], {
		env: { ...process.env, CLAUDE_PLUGIN_ROOT: pluginRoot },
	});
	expect(listedFiles(stdout)).toEqual([feature]);
});
