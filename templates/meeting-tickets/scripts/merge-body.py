#!/usr/bin/env python3
"""Insert or replace one meeting's marked section in an issue body. Prints the merged body.

Usage: merge-body.py <existing_body_file> <section_file> <meeting_id>
"""
import re
import sys

existing_path, section_path, meeting_id = sys.argv[1:4]
existing = open(existing_path).read().rstrip()
section = open(section_path).read().strip()

start = f"<!-- meeting-tickets:{meeting_id}:start -->"
end = f"<!-- meeting-tickets:{meeting_id}:end -->"
block = f"{start}\n{section}\n{end}"

pattern = re.compile(re.escape(start) + r".*?" + re.escape(end), re.DOTALL)
if pattern.search(existing):
    merged = pattern.sub(lambda _: block, existing, count=1)
elif existing:
    merged = f"{existing}\n\n---\n\n{block}"
else:
    merged = block

print(merged)
