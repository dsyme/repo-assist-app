/** Caret-escapes cmd.exe metacharacters in an unquoted argument. */
export function escapeCmdArg(arg: string): string {
  return arg.replace(/[&|<>^()]/g, '^$&')
}
