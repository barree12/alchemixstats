// web3 4.x decodes integers from contract calls as BigInt; web3 1.x returned
// decimal strings. The app divides and parseInt()s those values as it always
// has, so call results are turned back into strings here and nothing that
// reads them has to change.
function toLegacy(value) {
  if (typeof value === 'bigint') return value.toString();
  if (Array.isArray(value)) return value.map(toLegacy);
  if (value !== null && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value)) out[key] = toLegacy(value[key]);
    return out;
  }
  return value;
}

// A read-only contract: `contract.methods.name(...args).call()`, as before.
export function readContract(web3, abi, address) {
  const contract = new web3.eth.Contract(abi, address);
  const methods = new Proxy(contract.methods, {
    get: (target, name) => (...args) => {
      const method = target[name](...args);
      return { call: (...callArgs) => method.call(...callArgs).then(toLegacy) };
    },
  });
  return { methods };
}
