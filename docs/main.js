const BASE_COMMAND = "npx @spar-kit/install";
const TARGET_ORDER = ["default", "claude", "gemini", "cursor"];
const TARGET_SKILLS = {
  default: ".agents/skills/",
  claude: ".claude/skills/",
  gemini: ".agents/skills/",
  cursor: ".cursor/skills/",
};

const statusNode = document.getElementById("copy-status");
const installCommandNode = document.getElementById("install-command");
const summaryNode = document.getElementById("install-summary");
const defaultGroupNode = document.querySelector("[data-default-group]");
const targetButtons = Array.from(document.querySelectorAll("[data-target]"));
const moreBadgesButton = document.querySelector("[data-more-badges]");
const extraBadges = Array.from(document.querySelectorAll("[data-extra-badge]"));
const copyButton = document.querySelector("[data-copy-target]");

function selectNodeText(node) {
  if (!node) {
    return;
  }

  const selection = window.getSelection();
  if (!selection) {
    return;
  }

  const range = document.createRange();
  range.selectNodeContents(node);
  selection.removeAllRanges();
  selection.addRange(range);
}

function announceStatus(message) {
  if (!statusNode) {
    return;
  }

  statusNode.textContent = "";
  window.setTimeout(() => {
    statusNode.textContent = message;
  }, 40);
}

function renderInstallState({ announce = false } = {}) {
  if (!installCommandNode) {
    return;
  }

  const active = TARGET_ORDER.filter((flag) => {
    const button = targetButtons.find((b) => b.dataset.target === flag);
    return button && button.getAttribute("aria-pressed") === "true";
  });

  const emitFlags =
    active.length === 0 || (active.length === 1 && active[0] === "default")
      ? []
      : active;

  installCommandNode.replaceChildren(
    BASE_COMMAND,
    ...emitFlags.flatMap((flag) => [
      " ",
      Object.assign(document.createElement("span"), {
        className: "command-card__flag",
        textContent: `--${flag}`,
      }),
    ]),
  );

  if (defaultGroupNode) {
    const defaultActive = active.includes("default") || active.length === 0;
    defaultGroupNode.classList.toggle("is-inactive", !defaultActive);
  }

  if (summaryNode) {
    const effective = active.length === 0 ? ["default"] : active;
    const skillDirs = [...new Set(effective.map((flag) => TARGET_SKILLS[flag]))];
    const prefix =
      active.length === 0
        ? "Nothing selected — falls back to Default: "
        : "Installs skills to: ";

    const nodes = [prefix];
    skillDirs.forEach((dir, idx) => {
      if (idx > 0) {
        const sep = document.createElement("span");
        sep.className = "summary-sep";
        sep.textContent = "|";
        sep.setAttribute("aria-hidden", "true");
        nodes.push(sep);
      }
      const code = document.createElement("code");
      code.textContent = dir;
      nodes.push(code);
    });
    summaryNode.replaceChildren(...nodes);
  }

  if (copyButton) {
    copyButton.textContent = copyButton.getAttribute("data-default-label") || "Copy";
  }

  if (announce) {
    announceStatus(`Install command updated to ${installCommandNode.textContent}`);
  }
}

async function copyText(button) {
  const targetId = button.getAttribute("data-copy-target");
  const defaultLabel = button.getAttribute("data-default-label") || "Copy";
  const successLabel = button.getAttribute("data-success-label") || "Copied";
  const target = targetId ? document.getElementById(targetId) : null;

  if (!target) {
    return;
  }

  const text = target.textContent || BASE_COMMAND;

  try {
    await navigator.clipboard.writeText(text);
    button.textContent = successLabel;
    announceStatus("Install command copied to clipboard.");

    window.clearTimeout(button.resetTimer);
    button.resetTimer = window.setTimeout(() => {
      button.textContent = defaultLabel;
    }, 1800);
  } catch {
    selectNodeText(target);
    button.textContent = "Press Ctrl+C";
    announceStatus("Copy failed. Select the command and copy it manually.");

    window.clearTimeout(button.resetTimer);
    button.resetTimer = window.setTimeout(() => {
      button.textContent = defaultLabel;
    }, 2200);
  }
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const next = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(next));
    renderInstallState({ announce: true });
  });
});

if (moreBadgesButton) {
  moreBadgesButton.addEventListener("click", () => {
    const open = moreBadgesButton.getAttribute("aria-expanded") !== "true";
    moreBadgesButton.setAttribute("aria-expanded", String(open));
    extraBadges.forEach((badge) => {
      badge.hidden = !open;
    });
    moreBadgesButton.textContent = open ? "Show less" : `+ ${extraBadges.length} more`;
  });
}

if (copyButton) {
  copyButton.addEventListener("click", () => {
    copyText(copyButton);
  });
}

if (installCommandNode) {
  installCommandNode.addEventListener("click", () => {
    selectNodeText(installCommandNode);
    announceStatus("Install command selected.");
  });

  installCommandNode.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectNodeText(installCommandNode);
      announceStatus("Install command selected.");
    }
  });
}

renderInstallState();
