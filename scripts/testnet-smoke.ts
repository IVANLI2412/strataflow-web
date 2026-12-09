/**
 * Testnet smoke check: proves the dApp's argument encoding matches the
 * deployed StrataFlow contract by simulating real calls through the same
 * SorobanTxPipeline the UI uses. Simulation is read-only: nothing is signed
 * or submitted, so no secret key is needed.
 *
 *   npm run smoke:testnet
 *
 * Env overrides: NEXT_PUBLIC_STRATAFLOW_CONTRACT_ID, SMOKE_SOURCE_ACCOUNT
 */
import { Keypair } from '@stellar/stellar-sdk';
import { SorobanTxPipeline } from '../src/lib/soroban-tx';

const CONTRACT_ID =
  process.env.NEXT_PUBLIC_STRATAFLOW_CONTRACT_ID ??
  'CDXVD3AA43SE2D52ZBJSH3RDKAPOYG6OCDAZGSQD6M5TCBQIG3HTLY6J';

// Any funded testnet account works as the simulation source; default to the
// protocol admin listed in the contracts README.
const SOURCE =
  process.env.SMOKE_SOURCE_ACCOUNT ??
  'GBWFZHBYEKF5MR2MHW7JAZX6ZRI2PKKBL6IALEMJSBMU4JMDSIB34KP5';

// Native XLM Stellar Asset Contract on testnet.
const XLM_SAC = 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC';

async function main() {
  const pipeline = new SorobanTxPipeline('TESTNET');
  let failures = 0;

  const check = async (label: string, method: string, args: ReturnType<typeof SorobanTxPipeline.buildCreateAgreementArgs> = []) => {
    const sim = await pipeline.simulateTransaction(SOURCE, CONTRACT_ID, method, args);
    if (sim.isSuccess) {
      console.log(`PASS ${label}:`, sim.result);
    } else {
      failures++;
      console.error(`FAIL ${label}: ${sim.error}`);
    }
  };

  await check('get_contract_version', 'get_contract_version');
  await check('is_paused', 'is_paused');

  const args = SorobanTxPipeline.buildCreateAgreementArgs({
    client: SOURCE,
    provider: Keypair.random().publicKey(),
    arbiter: Keypair.random().publicKey(),
    token: XLM_SAC,
    deadline: Math.floor(Date.now() / 1000) + 7 * 86400,
    milestoneDescriptions: ['Design mockups', 'Implementation'],
    milestoneAmounts: [10_000_000n, 20_000_000n],
  });
  await check('create_agreement (simulated)', 'create_agreement', args);

  if (failures > 0) {
    console.error(`${failures} check(s) failed against ${CONTRACT_ID}`);
    process.exit(1);
  }
  console.log(`All checks passed against ${CONTRACT_ID}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
