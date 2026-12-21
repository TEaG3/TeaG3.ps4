// The TEa.G3 store edition is the product build. The upstream Homebrew-only edition remains
// separately identified and is not part of the TEa.G3 platform release contract.
  var EDITION = "store";
  var HOMEBREW_ONLY = EDITION === "homebrew";
  var EDITIONS = {
    store: { titleId: "PPSA99473", repo: "TEaG3/TeaG3.ps4", image: "TEa.G3-PS5.exfat", name: "TEa.G3" },
    homebrew: { titleId: "PPSA99472", repo: "JVK3R/JobeesLair-Homebrew", image: "JobeesLair-Homebrew.exfat", name: "Jobee'sLair Homebrew" }
  };

export { EDITION, EDITIONS, HOMEBREW_ONLY };
