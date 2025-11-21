#!/bin/bash
function getValue(){
  echo "$1" | jq -r ".$2.value"
}
pushd ../aws-infra-solo
outputs="$(terraform output -json)"
popd
export BUCKET="$(getValue "$outputs" docbucket)"
export SRC_KEY="d09ac8e4-f7b2-4221-a232-edfa5deaf7eb/root/bill/bill.json"
export DEST_PREFIX="d09ac8e4-f7b2-4221-a232-edfa5deaf7eb/root/Wohnungen/"
export YEAR=2024
export DIST_FOLDER="Abrechnung-2024-MP"
export MAX_ATTEMPTS_GET_AND_PRINT=10
export GET_AND_PRINT_INTERVAL=1000
export MODE=billing
