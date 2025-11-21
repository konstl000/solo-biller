#!/bin/bash

#source ./export.sh

podman rm -f test
podman run -d \
  --name test \
  -e "BUCKET=${BUCKET}" \
  -e "SRC_KEY=${SRC_KEY}" \
  -e "DEST_PREFIX=${DEST_PREFIX}" \
  -e "YEAR=${YEAR}" \
  -e "DIST_FOLDER=${DIST_FOLDER}" \
  -e "AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}" \
  -e "AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}" \
  -e "AWS_REGION=eu-west-1" \
  -e "MODE=${MODE}" \
  -p 6173:5173 \
  dist:test
