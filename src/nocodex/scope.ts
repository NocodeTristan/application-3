export let scope: Record<string, string> = {}

const noop = () => {}
let notify = noop

export function subscribe(callback: () => void) {
  notify = callback
  return () => { notify = noop }
}

export interface setScope {
  (key: string, value: string): void
  (change: Record<string, string>): void
}

export const setScope: setScope = (arg1: string | Record<string, string>, arg2?: string) => {
  let change: Record<string, string>
  if (typeof arg1 == "string" && arg2 !== undefined) {
    change = { [arg1]: arg2 }
  } else {
    change = arg1 as Record<string, string>
  }

  scope = { ...scope, ...change }
  notify()
}

export function pickScope(keys: string[]): Record<string, string> {
  const result: Record<string, string> = {};
  keys.forEach(key => { result[key] = scope[key] })
  return result;
}

export function getSnapshot() {
  return scope
}
