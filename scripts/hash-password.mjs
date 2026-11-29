#!/usr/bin/env node
// Generate a bcrypt hash for the CMS password.
//
// Usage:
//   node scripts/hash-password.mjs "your-password"   # arg (may show in shell history)
//   node scripts/hash-password.mjs                    # interactive, input hidden
//
// Then set the resulting hash as the env var CMS_PASSWORD_HASH
// (Vercel: Project Settings > Environment Variables), and you may remove the
// old ADMIN_PASSCODE. There is no default password in code — the CMS stays
// locked until this env var is set.
import bcrypt from "bcryptjs";

function askHidden(prompt) {
  return new Promise((resolve) => {
    process.stdout.write(prompt);
    let input = "";
    const stdin = process.stdin;
    const raw = typeof stdin.setRawMode === "function";
    if (raw) stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    const onData = (ch) => {
      if (ch === "\r" || ch === "\n" || ch === "\u0004") {
        if (raw) stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener("data", onData);
        process.stdout.write("\n");
        resolve(input);
      } else if (ch === "\u0003") {
        process.exit(1);
      } else if (ch === "\u007f" || ch === "\b") {
        if (input.length) {
          input = input.slice(0, -1);
          process.stdout.write("\b \b");
        }
      } else {
        input += ch;
        process.stdout.write(raw ? "*" : ch);
      }
    };
    stdin.on("data", onData);
  });
}

(async () => {
  let pwd = process.argv[2];
  if (!pwd) {
    pwd = await askHidden("Password CMS baru: ");
    const confirm = await askHidden("Ulangi password: ");
    if (pwd !== confirm) {
      console.error("Password tidak cocok. Ulangi.");
      process.exit(1);
    }
  }
  if (!pwd || pwd.length < 6) {
    console.error("Password minimal 6 karakter.");
    process.exit(1);
  }
  const hash = await bcrypt.hash(pwd, 10);
  console.log("\nSet env var berikut (Vercel Project Settings > Environment Variables):\n");
  console.log("CMS_PASSWORD_HASH=" + hash);
  console.log("\n(Setelah terpasang, ADMIN_PASSCODE lama boleh dihapus.)");
})();
