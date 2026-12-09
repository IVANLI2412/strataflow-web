# StrataFlow Roadmap

StrataFlow is a non-custodial milestone escrow on Stellar: a client locks funds in a Soroban contract, a provider delivers against milestones, and an arbiter settles disputes. The project spans three repositories:

| Repo | Role |
|---|---|
| [strataflow-contracts](https://github.com/StrataFlow-Org/strataflow-contracts) | Soroban escrow contract (Rust) |
| [strataflow-web](https://github.com/StrataFlow-Org/strataflow-web) | Next.js dApp, Freighter signing |
| [strataflow-backend](https://github.com/StrataFlow-Org/strataflow-backend) | Event indexer, SEP-10 auth, REST API |

## Where things stand (December 2026)

- The contract is deployed on testnet: `CDXVD3AA43SE2D52ZBJSH3RDKAPOYG6OCDAZGSQD6M5TCBQIG3HTLY6J`.
- The dApp could not reach it after testnet moved to protocol 30, because stellar-sdk 12 can't decode the new XDR. This is fixed in [web#1](https://github.com/StrataFlow-Org/strataflow-web/pull/1) and [backend#1](https://github.com/StrataFlow-Org/strataflow-backend/pull/1), and a daily testnet smoke check now guards against a repeat.
- The deployed wasm isn't source-verified yet. [contracts#1](https://github.com/StrataFlow-Org/strataflow-contracts/pull/1) adds attested release builds.

## Milestone 1: Usable on testnet

Goal: someone with Freighter can run a full agreement lifecycle on the live site.

- [ ] Read agreements from the contract when the indexer is offline ([web#5](https://github.com/StrataFlow-Org/strataflow-web/issues/5))
- [ ] Reject milestones from the UI ([web#2](https://github.com/StrataFlow-Org/strataflow-web/issues/2))
- [ ] Mutual cancellation from the UI ([web#3](https://github.com/StrataFlow-Org/strataflow-web/issues/3))
- [ ] Arbiter reassignment from the UI ([web#4](https://github.com/StrataFlow-Org/strataflow-web/issues/4))
- [ ] Current Freighter API ([web#6](https://github.com/StrataFlow-Org/strataflow-web/issues/6))
- [ ] End-to-end lifecycle test on testnet ([web#9](https://github.com/StrataFlow-Org/strataflow-web/issues/9))
- [ ] Cut `v1.0.1` and redeploy from the attested artifact (maintainer)

## Milestone 2: Reliable indexing

- [ ] Cursor-based event paging and retention-gap handling ([backend#2](https://github.com/StrataFlow-Org/strataflow-backend/issues/2))
- [ ] Decoder tested against real testnet events ([backend#5](https://github.com/StrataFlow-Org/strataflow-backend/issues/5))
- [ ] Fastify 5 ([backend#3](https://github.com/StrataFlow-Org/strataflow-backend/issues/3))
- [ ] Deploy the backend publicly and point the dApp at it (maintainer)

## Milestone 3: Contract hardening

- [ ] Current soroban-sdk ([contracts#3](https://github.com/StrataFlow-Org/strataflow-contracts/issues/3))
- [ ] Property-based tests for capital conservation ([contracts#4](https://github.com/StrataFlow-Org/strataflow-contracts/issues/4))
- [ ] Zero clippy warnings, enforced in CI ([contracts#2](https://github.com/StrataFlow-Org/strataflow-contracts/issues/2))
- [ ] External review before any mainnet deployment

## Codebase health

- [ ] Wire up or delete unused components ([web#7](https://github.com/StrataFlow-Org/strataflow-web/issues/7))
- [ ] Name test files by feature ([web#8](https://github.com/StrataFlow-Org/strataflow-web/issues/8), [backend#4](https://github.com/StrataFlow-Org/strataflow-backend/issues/4))

Mainnet is out of scope until Milestone 3 is done.

Want to help? See [CONTRIBUTING.md](CONTRIBUTING.md#-contributing-through-the-stellar-wave).
