import { resolve } from "path";
import { detectGitAuthor, defaultRepoDir } from "./detect.js";
import { writeMorningConfig } from "./setup-morning.js";

/**
 * declarative setup forms — each skill that needs configuration gets a field list
 * the generic <SkillSetup> component walks through, plus a pure writer function.
 * `default` may be a function for lazy detection (resolved once at form mount).
 */
export const SETUP_FIELDS = {
    morning: {
        title: "morning setup",
        fields: [
            { key: "gitAuthor", label: "git author email", default: () => detectGitAuthor() },
            {
                key: "repoDir",
                label: "repo directory",
                default: () => defaultRepoDir(),
                transform: resolve,
            },
            { key: "workRemotePattern", label: "work remote pattern", default: "gitlab" },
            { key: "personalRemotePattern", label: "personal remote pattern", default: "github" },
        ],
        write: writeMorningConfig,
    },
};
