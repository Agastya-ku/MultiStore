// ==============================================================================
// MultiStore Master End-to-End Regression Suite (Phases 1 through 8)
// Automatically orchestrates full verification of:
// - Phase 1: Database Foundation & Schema
// - Phase 2: Supabase Auth & Role-Based Access Control
// - Phase 3: Shops & Master Product Catalogue
// - Phase 4: QR Codes, Saved Shops & Hyperlocal Discovery
// - Phase 5: Real Order System & Immutable Snapshots
// - Phase 6: Real-Time Synchronization & Reconnection
// - Phase 7: Inventory Management, Live Analytics, Admin & Investor Metrics
// - Phase 8: Security Audit, RLS Hardening, Production QA & Investor Demo
// ==============================================================================

import { execSync } from 'child_process';
import path from 'path';

console.log('\n==================================================================');
console.log('🌟 MULTISTORE FULL 8-PHASE MASTER REGRESSION TEST SUITE');
console.log('==================================================================');

const phases = [
  { name: 'Phase 1: Database Foundation', script: 'scripts/test_phase1_database.ts' },
  { name: 'Phase 2: Authentication & RBAC', script: 'scripts/test_phase2_auth.ts' },
  { name: 'Phase 3: Shops & Master Catalogue', script: 'scripts/test_phase3_catalog_and_shops.ts' },
  { name: 'Phase 4: QR & Saved Shops', script: 'scripts/test_phase4_qr_and_saved_shops.ts' },
  { name: 'Phase 5: Real Order System', script: 'scripts/test_phase5_real_orders.ts' },
  { name: 'Phase 6: Real-Time Order Sync', script: 'scripts/test_phase6_realtime_orders.ts' },
  { name: 'Phase 7: Inventory + Analytics + Admin', script: 'scripts/test_phase7_inventory_analytics_admin.ts' },
  { name: 'Phase 8: Security Audit + QA + Investor Demo', script: 'scripts/test_phase8_security_qa.ts' },
];

let allPassed = true;

for (const phase of phases) {
  console.log(`\n⏳ Running ${phase.name}...`);
  try {
    const output = execSync(`export PATH="/Users/mac/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsx -r ./scripts/setup_node.cjs --env-file=.env ${phase.script}`, {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: 'pipe'
    });
    console.log(output);
    console.log(`✅ ${phase.name} PASSED!`);
  } catch (err: any) {
    console.error(`❌ ${phase.name} FAILED!`);
    if (err.stdout) console.log(err.stdout);
    if (err.stderr) console.error(err.stderr);
    allPassed = false;
    break;
  }
}

console.log('\n==================================================================');
if (allPassed) {
  console.log('🏆 ALL 8 MULTISTORE BACKEND PHASES PASSED WITH 100% SUCCESS!');
  console.log('==================================================================\n');
  process.exit(0);
} else {
  console.error('💥 ONE OR MORE PHASES FAILED.');
  console.log('==================================================================\n');
  process.exit(1);
}
