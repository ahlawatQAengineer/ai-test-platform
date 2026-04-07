#!/usr/bin/env bash
set -e

# Start TypeScript agent server in background
(cd ../agents-ts && npm install && npm run build > /tmp/agent-server.log 2>&1 &)

# Run Python test runner
python ../runner/run_tests.py

echo "Done"
