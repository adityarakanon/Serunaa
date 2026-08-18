const git = require("isomorphic-git");
const http = require("isomorphic-git/http/node");
const fs = require("fs");
const path = require("path");

async function pushToGithub(token) {
  const dir = path.resolve(__dirname, "..");
  const authToken = token || process.env.GITHUB_TOKEN;

  if (!authToken) {
    console.error("❌ GITHUB_TOKEN tidak ditemukan. Silakan masukkan Personal Access Token (PAT) GitHub.");
    process.exit(1);
  }

  console.log("🚀 Memulai push ke GitHub (https://github.com/adityarakanon/Serunaa.git)...");

  try {
    const res = await git.push({
      fs,
      http,
      dir,
      remote: "origin",
      ref: "main",
      force: true,
      onAuth: () => ({
        username: authToken,
        password: ""
      })
    });

    console.log("✅ Berhasil di-push ke GitHub!");
    console.log(res);
  } catch (err) {
    console.error("❌ Gagal push:", err.message, err.data || "");
  }
}

const tokenArg = process.argv[2];
pushToGithub(tokenArg);
