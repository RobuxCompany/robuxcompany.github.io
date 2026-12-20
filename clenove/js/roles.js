const ROLES = {
  owner: {
    name: "Owner",
    priority: 100,
    textGradient: "linear-gradient(#c1ffbb, #65ff51, #c1ffbb)",
    borderGradient: "linear-gradient(120deg, #65ff51, #c1ffbb, #65ff51, #c1ffbb, #65ff51)",
    glow: "0 0 8px 2px #65ff5150"
  },
  manager: {
    name: "Manager",
    priority: 90,
    textGradient: "linear-gradient(#ff5e99, #ff7ea1)",
    borderGradient: "linear-gradient(120deg, #ff76a8, #ff2167)",
    glow: "0 0 8px 2px #ff76a850"
  },
  sponsor: {
    name: "Sponsor",
    priority: 80,
    textGradient: "linear-gradient(#d587ff, #ff8bf1)",
    borderGradient: "linear-gradient(45deg, #ffb0f6, #e06afb, #ffb0f6)",
    glow: "none"
  },
  vip: {
    name: "VIP",
    priority: 70,
    textGradient: "linear-gradient(#fff6d4, #ffd373, #fff6d4)",
    borderGradient: "linear-gradient(45deg, #fff6d4, #ffd373, #fff6d4)",
    glow: "none"
  },
  "female-member": {
    name: "Member",
    priority: 60, // Stejná priorita jako Member, aby se řadili dohromady podle levelu
    textGradient: "linear-gradient(#ff98d6, #ff60ff, #ff98d6)",
    borderGradient: "linear-gradient(45deg, #ff98d6, #ff60ff, #ff98d6)",
    glow: "none"
  },
  member: {
    name: "Member",
    priority: 60,
    textGradient: "linear-gradient(#adefff, #15e0ff, #adefff)",
    borderGradient: "linear-gradient(0deg, #50ffff, #15a1ff, #50ffff)",
    glow: "none"
  },
  "female-guest": {
    name: "Guest",
    priority: 50,
    textGradient: "linear-gradient(#ff9eff, #ffbaf5, #ff9eff)",
    borderGradient: "linear-gradient(0deg, #ff9eff, #ffbaf5, #ff9eff)",
    glow: "none"
  },
  guest: {
    name: "Guest",
    priority: 50,
    textGradient: "linear-gradient(#c97e23, #ff9a27)",
    borderGradient: "linear-gradient(0deg, #c97e23, #ff9a27)",
    glow: "none"
  }
};