import { describe, expect, it } from 'vitest'
import { escapeCmdArg } from './cmd-escape'

describe('escapeCmdArg', () => {
  it('leaves a plain URL unchanged', () => {
    const url = 'https://github.com/owner/repo/pull/1#issuecomment-2'
    expect(escapeCmdArg(url)).toBe(url)
  })

  it('escapes every cmd.exe metacharacter', () => {
    expect(escapeCmdArg('a&b|c<d>e^f(g)')).toBe('a^&b^|c^<d^>e^^f^(g^)')
  })
})
