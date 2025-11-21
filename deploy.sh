#!/bin/bash
#!/bin/bash
: ${REPO_NAME:="billing-distributor"}
function useDocker(){
  echo "docker found, using it"
  _docker=docker
}
function usePodman(){
  echo "trying to use podman instead of docker"
  _docker=podman
}
function defineDocker(){
  docker ps >/dev/null 2>/dev/null && useDocker || usePodman
}

function build(){
  ${_docker} build . -t ${account_id}.dkr.ecr.eu-west-1.amazonaws.com/${REPO_NAME}:latest
}

function push(){
  ${_docker} push ${account_id}.dkr.ecr.eu-west-1.amazonaws.com/${REPO_NAME}:latest
}

function login() {
  ${_docker} login -u AWS -p "$(aws ecr get-login-password)" "$(aws sts get-caller-identity | jq -r '.Account').dkr.ecr.eu-west-1.amazonaws.com"
}

function main(){
  source ./export.sh
  account_id="$(aws sts get-caller-identity --query "Account" --output text)"
  defineDocker
  login
  build
  push
}

main
