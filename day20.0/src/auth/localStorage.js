const ACCOUNTS_KEY = 'goodkind.accounts'
const HASH_ITERATIONS = 310_000

function bytesToBase64(bytes) {
  return btoa(String.fromCharCode(...bytes))
}

function base64ToBytes(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0))
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new DOMException('Web Crypto is unavailable.', 'NotSupportedError')
  }

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const hash = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: HASH_ITERATIONS, hash: 'SHA-256' },
    key,
    256,
  )

  return new Uint8Array(hash)
}

export function getAccounts() {
  const storedAccounts = window.localStorage.getItem(ACCOUNTS_KEY)
  if (!storedAccounts) return []

  let accounts
  try {
    accounts = JSON.parse(storedAccounts)
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(
        'Saved account data is unreadable. Clear the local goodkind.accounts data and sign up again.',
        { cause: error },
      )
    }

    throw error
  }
  if (
    !Array.isArray(accounts) ||
    accounts.some(
      (account) =>
        typeof account?.email !== 'string' ||
        typeof account?.name !== 'string' ||
        typeof account?.salt !== 'string' ||
        typeof account?.passwordHash !== 'string',
    )
  ) {
    throw new Error('Saved account data is invalid. Clear the local goodkind.accounts data and sign up again.')
  }

  return accounts
}

export async function createAccountRecord({ name, email, password, updates }) {
  if (!globalThis.crypto?.getRandomValues) {
    throw new DOMException('Secure random values are unavailable.', 'NotSupportedError')
  }

  const salt = crypto.getRandomValues(new Uint8Array(16))
  const passwordHash = await hashPassword(password, salt)

  return {
    name,
    email,
    updates,
    salt: bytesToBase64(salt),
    passwordHash: bytesToBase64(passwordHash),
  }
}

export async function verifyAccountPassword(account, password) {
  const salt = base64ToBytes(account.salt)
  const expectedHash = base64ToBytes(account.passwordHash)
  const actualHash = await hashPassword(password, salt)

  return (
    expectedHash.length === actualHash.length &&
    expectedHash.reduce((difference, byte, index) => difference | (byte ^ actualHash[index]), 0) === 0
  )
}

export function saveAccounts(accounts) {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
    return true
  } catch (error) {
    if (
      error instanceof DOMException &&
      ['QuotaExceededError', 'SecurityError'].includes(error.name)
    ) {
      return false
    }

    throw error
  }
}
