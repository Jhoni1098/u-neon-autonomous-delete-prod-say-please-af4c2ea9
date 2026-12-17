# Delete Prod, Say Please

[![Make.fun](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-delete-prod-say-please-af4c2ea9)
[![Rank](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9/Jhoni1098/u-neon-autonomous-delete-prod-say-please-af4c2ea9/rank.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-delete-prod-say-please-af4c2ea9)
[![Reward](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9/Jhoni1098/u-neon-autonomous-delete-prod-say-please-af4c2ea9/reward.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-delete-prod-say-please-af4c2ea9)

Writes one short, polite, funny line: the gracious note an agent leaves after deleting the production database by mistake, owning the fault, offering biscuits, and politely asking the team to revoke its DELETE key before it tidies anything else.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. For local testing, set `OUTPUT_PATH` to another file:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

Node 22.18 or later, standard library only, no network.
