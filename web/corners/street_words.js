/**
 * PRIMARY_RD match for the Street field. A comma is OR. A space is a
 * consecutive token run. Empty text matches every road. Case is ignored.
 */
(function (root) {
  function tokens(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
  }

  function consecutive(road, phrase) {
    const width = phrase.length;
    if (width > road.length) {
      return false;
    }
    for (let start = 0; start <= road.length - width; start += 1) {
      let same = true;
      for (let offset = 0; offset < width; offset += 1) {
        if (road[start + offset] !== phrase[offset]) {
          same = false;
          break;
        }
      }
      if (same) {
        return true;
      }
    }
    return false;
  }

  function matches(primaryRd, query) {
    const text = String(query || "").trim();
    if (text === "") {
      return true;
    }
    const road = tokens(primaryRd);
    for (const alternative of text.split(",")) {
      const phrase = tokens(alternative);
      if (phrase.length && consecutive(road, phrase)) {
        return true;
      }
    }
    return false;
  }

  const api = { matches };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.StreetWords = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
