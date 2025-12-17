interface Test {
  description: string;
  fn: () => void | Promise<void>;
}

interface Suite {
  description: string;
  tests: Test[];
}

const suites: Suite[] = [];
let currentSuite: Suite | null = null;

/**
 * Groups related tests together.
 * @param description Name of the test suite
 * @param fn Function containing the tests
 */
export function describe(description: string, fn: () => void) {
  const previousSuite = currentSuite;
  const newSuite: Suite = { description, tests: [] };
  currentSuite = newSuite;
  
  try {
    fn();
    suites.push(newSuite);
  } finally {
    currentSuite = previousSuite;
  }
}

/**
 * Defines a test case.
 * @param description Name of the test
 * @param fn The test function
 */
export function test(description: string, fn: () => void | Promise<void>) {
  if (!currentSuite) {
    const defaultSuite = suites.find(s => s.description === "Root") || { description: "Root", tests: [] };
    if (!suites.includes(defaultSuite)) suites.push(defaultSuite);
    defaultSuite.tests.push({ description, fn });
    return;
  }
  currentSuite.tests.push({ description, fn });
}

/**
 * Assertion function.
 * @param actual The value to check
 */
export function expect(actual: unknown): {
  toBe(expected: unknown): void;
} {
  return {
    /**
     * Checks if actual value equals expected value.
     * @param expected The expected value
     */
    toBe(expected: unknown) {
      if (actual !== expected) {
        throw new Error(`Expected ${JSON.stringify(expected)}, but got ${JSON.stringify(actual)}`);
      }
    }
  };
}

/**
 * Runs all registered tests and reports results.
 */
export async function run() {
  console.log("Running tests...\n");
  let passed = 0;
  let failed = 0;

  for (const suite of suites) {
    if (suite.description !== "Root") console.log(suite.description);
    
    for (const t of suite.tests) {
      try {
        await t.fn();
        console.log(`  ✓ ${t.description}`);
        passed++;
      } catch (e) {
        console.error(`  ✗ ${t.description}`);
        if (e instanceof Error) {
          console.error(`    Error: ${e.message}`);
        } else {
          console.error(`    Error: ${String(e)}`);
        }
        failed++;
      }
    }
  }

  console.log(`\nResults: ${passed} passed, ${failed} failed.`);
  
  if(failed > 0) {
    // @ts-ignore
    Deno.exit(1);
  }
}
