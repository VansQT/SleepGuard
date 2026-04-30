import { access, cp, mkdir, rm } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const staticEntries = [
    "index.html",
    "css",
    "js",
    "assets"
];

async function exists(targetPath) {
    try {
        await access(targetPath, constants.F_OK);
        return true;
    } catch {
        return false;
    }
}

async function build() {
    await rm(distDir, { recursive: true, force: true });
    await mkdir(distDir, { recursive: true });

    for (const entry of staticEntries) {
        const sourcePath = path.join(rootDir, entry);

        if (!(await exists(sourcePath))) {
            continue;
        }

        await cp(sourcePath, path.join(distDir, entry), { recursive: true });
    }

    console.log(`Static site prepared in ${distDir}`);
}

build().catch((error) => {
    console.error("Vercel build failed:", error);
    process.exitCode = 1;
});
