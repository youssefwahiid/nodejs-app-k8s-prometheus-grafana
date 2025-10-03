#!/bin/bash

# Function to continuously send requests
send_requests() {
    while true; do
        curl -sS http://54.234.30.164:31129 > /dev/null
        echo "Request sent"
        sleep 0.0667   # ~1/15 seconds
    done
}

# Start multiple background request loops
pids=()
for ((i=1; i<=15; i++)); do
    send_requests &                # Run in background
    pids[$i]=$!                    # Store process ID
done

# Handle Ctrl+C gracefully
trap 'echo "Exiting..."; kill ${pids[*]} 2>/dev/null; exit' INT

# Wait for all background jobs (keeps script alive)  
wait
