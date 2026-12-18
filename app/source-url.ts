// Pin the public archive links to the current GitHub repository revision so
// relative catalog paths resolve to downloadable raw source files.
const repositoryAssetCommit = "07c302dfa7d4d686ef72973070bcd81667757ba3";

// A small set of records was removed from the current public branch after
// publication. Keep those records source-linked to the last public commit
// that still contains the original file; the two paths that have no public
// commit remain bundled by bundled-public-assets.ts.
const legacyRepositoryCommits: Record<string, string> = {
  "/ipp-docs/ipp-20261218-3b189719a379.pdf": "27ff890c71104d6fc2faf1b892f8020860eff3a8",
  "/ipp-docs/ipp-20261218-794b5d3c8323.pdf": "27ff890c71104d6fc2faf1b892f8020860eff3a8",
  "/ipp-docs/ipp-20261218-0545569a1fdb.pdf": "27ff890c71104d6fc2faf1b892f8020860eff3a8",
  "/ipp-docs/ipp-20261218-02d414511a09.pdf": "27ff890c71104d6fc2faf1b892f8020860eff3a8",
  "/ipp-docs/ipp-20261218-296b69a831aa.pdf": "27ff890c71104d6fc2faf1b892f8020860eff3a8",
  "/ipp-docs/ipp-20261218-7333ce3e11f9.pdf": "27ff890c71104d6fc2faf1b892f8020860eff3a8",
  "/ipp-docs/ipp-20261218-df7cc9c3fbc5.pdf": "2bf5e976a747ecc7c2931f7cb510e8121a2e4e9b",
  "/ipp-docs/ipp-20261218-08c4f69c57ac.pdf": "2bf5e976a747ecc7c2931f7cb510e8121a2e4e9b",
  "/ipp-docs/ipp-20261218-33a91432593d.pdf": "2bf5e976a747ecc7c2931f7cb510e8121a2e4e9b",
  "/ipp-docs/ipp-20261218-0ac8a59751cc.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-fc4887f0388f.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-d176b5a5a1db.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-de43074433ff.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-81a1f10803b0.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-1efc47f8862a.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-90fabd14b8f8.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-160a73f2e6d2.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",
  "/ipp-docs/ipp-20261218-3c1b13160640.pdf": "e7160a2f074ef69b7306febf2f7329552a943bd3",

  // The four May 2018 timeline citations use a relative path. Match the
  // catalog's byte-verified original; the default archive revision returns 404.
  "/findings-docs/045-25d3c10b9ea8.pdf": "4535081d2398301cd01bb92501f2fc2e1a83e3ed",
  // Byte-verified immutable originals; keeping delivery here avoids duplicating
  // these files in the size-limited Sites deployment package.
  "/findings-docs/122-e9b5255695c3.pdf": "9994ed932ee1600ea10fecb2b3ad80a9595bb3b5",
  "/npdes-docs/038-8191c7e18aac.pdf": "07c302dfa7d4d686ef72973070bcd81667757ba3",
  "/wexford-docs/014-a6e913ab7006.pdf": "1f44c9e90e718f6e130bdfc319be48098d2163e5",
  "/compliance-docs/004-044b89235b40.msg": "efa59ca098bc5d59adef6edd8705cd336b9fd601",
  "/compliance-docs/006-bd78c5e76142.msg": "efa59ca098bc5d59adef6edd8705cd336b9fd601",
  "/compliance-docs/008-5fff30df4912.pdf": "f930d63655fe41489cb346522a9f841daaa8bd3b",
  "/compliance-docs/010-96bc79c5922b.pdf": "090f882f1898d723a41afe0a2d7956fb07c0afed",
  "/compliance-docs/011-afac7f09906b.pdf": "090f882f1898d723a41afe0a2d7956fb07c0afed",
  "/findings-docs/165-676065b15331.pdf": "c70e207e050af819ac12afc6cfbd48a460785688",
  "/findings-docs/168-cdc906173203.pdf": "306ed6b13e18e3a169e19f2f7d29377ae07e5f2e",
  "/findings-docs/172-f779ef08f411.pdf": "8b4494682914892f5ac6d80d9017e6faa6575b19",
  "/findings-docs/173-87cc40ccea58.pdf": "8e08811be492f1b387d5b5209ee0506889f26379",
  "/findings-docs/174-f091763d0d37.pdf": "8e08811be492f1b387d5b5209ee0506889f26379",
  "/form-submission-docs/form-submission-073-c84ac8484363.pdf": "a0ee86951939e0e9203f0c44829b13d89cf5d10e",
  "/pfas-docs/002-aca419b24a35.pdf": "07013e14f59eb25695c62fdf4be584fc509ad96f",
  "/pfas-docs/102-03b43f8e8597.pdf": "8b4494682914892f5ac6d80d9017e6faa6575b19",
  "/pfas-docs/001-391d2cff96ef.msg": "8d7d759d5377b74e9aee5c7b13da2252fc1cde53",
  "/pfas-docs/009-c720082b6790.msg": "8d7d759d5377b74e9aee5c7b13da2252fc1cde53",
  "/wexford-docs/104-6815e2f8b48e.pdf": "f0d7fddc9b8cd675768e82263f8684c860fbf3c0",
};

const repositoryBlobPath =
  /^\/(?:cazey43|BLAXWATER)\/cadillac-pfas-event-trace\/blob\/([0-9a-f]{40})\/public(\/.*)$/i;

function encodedRepositoryPath(path: string): string {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
    .join("/");
}

export function repositorySourceUrl(url: string): string {
  const [base, fragment] = url.split("#", 2);

  if (/^https:\/\/github\.com\//i.test(base)) {
    const parsed = new URL(base);
    const repositoryPath = parsed.pathname.match(repositoryBlobPath);
    if (!repositoryPath) return url;

    const sourcePath = decodeURIComponent(repositoryPath[2]);
    const commit = legacyRepositoryCommits[sourcePath] ?? repositoryPath[1].toLowerCase();
    const pinnedBase =
      `https://github.com/BLAXWATER/cadillac-pfas-event-trace/blob/${commit}/public`;
    return `${pinnedBase}${encodedRepositoryPath(sourcePath)}${fragment ? `#${fragment}` : ""}`;
  }

  if (!base.startsWith("/")) return url;

  const encodedPath = encodedRepositoryPath(base);
  const commit = legacyRepositoryCommits[base] ?? repositoryAssetCommit;
  const repositoryAssetBase =
    `https://github.com/BLAXWATER/cadillac-pfas-event-trace/blob/${commit}/public`;

  return `${repositoryAssetBase}${encodedPath}${fragment ? `#${fragment}` : ""}`;
}
