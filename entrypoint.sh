#!/bin/bash
echo "starting the renderer app ..."
npm run dev -- --host &
pid="$!"
echo "starting the distributor ..."
node main.js
echo "all done, shutting down"
kill "$pid"
