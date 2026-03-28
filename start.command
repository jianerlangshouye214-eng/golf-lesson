#!/bin/bash
cd "$(dirname "$0")"
echo "Starting local server for Kano Music Archive..."
# Use npx serve if available, else standard python server as backup
if npx -v >/dev/null 2>&1; then
  npx serve . &
  SERVER_PID=$!
  sleep 2
  open http://localhost:3000
else
  python3 -m http.server 3000 &
  SERVER_PID=$!
  sleep 2
  open http://localhost:3000
fi

# Keep script running to allow server to stay up, then kill on close
echo "Press Ctrl+C to stop the server."
wait $SERVER_PID
