#!/bin/sh
set -e
cd "$(dirname "$0")"
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
cp -R .claude/skills/. "$HOME/.claude/skills/"
cp -R .claude/agents/. "$HOME/.claude/agents/"
echo "installed $(ls .claude/skills | wc -l | tr -d ' ') skills and $(ls .claude/agents | wc -l | tr -d ' ') agents"
