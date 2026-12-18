import AstalHyprland from "gi://AstalHyprland?version=0.1";

function luaString(value: string): string {
	const escaped = value
		.replaceAll("\\", "\\\\")
		.replaceAll('"', '\\"')
		.replaceAll("\n", "\\n")
		.replaceAll("\r", "\\r")
		.replaceAll("\t", "\\t")
		.replace(
			/[\u0000-\u001f\u007f]/g,
			(char) => `\\${char.charCodeAt(0).toString().padStart(3, "0")}`,
		);

	return `"${escaped}"`;
}

export function shellQuote(value: string): string {
	return `'${value.replaceAll("'", "'\\''")}'`;
}

function dispatch(hyprland: AstalHyprland.Hyprland, expression: string) {
	hyprland.message(`dispatch ${expression}`);
}

export function dispatchExec(
	hyprland: AstalHyprland.Hyprland,
	command: string,
) {
	dispatch(hyprland, `hl.dsp.exec_cmd(${luaString(command)})`);
}

export function dispatchWorkspace(
	hyprland: AstalHyprland.Hyprland,
	workspaceId: number,
) {
	dispatch(hyprland, `hl.dsp.focus({ workspace = ${workspaceId} })`);
}

export function dispatchExit(hyprland: AstalHyprland.Hyprland) {
	dispatch(hyprland, "hl.dsp.exit()");
}
