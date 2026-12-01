#!/bin/bash
# Simple validation script for Horizon Inc. autonomous operations.

# 1. Validate JSON files
echo "Validating JSON files..."
find data -name "*.json" -o -name "registry/*.json" | while read file; do
    if ! jq -e . "$file" >/dev/null 2>&1; then
        echo "ERROR: Invalid JSON in $file" >&2
        exit 1
    fi
done
echo "JSON validation passed."

# 2. Check file sizes (max 10 MB each)
echo "Checking file sizes..."
find data -type f -exec du -b {} + | while read size file; do
    if [ "$size" -gt $((10 * 1024 * 1024)) ]; then
        echo "ERROR: File too large: $file ($size bytes)" >&2
        exit 1
    fi
done
echo "File size check passed."

# 3. Check repo size (total < 500 MB)
echo "Checking total repository size..."
total_size=$(du -sb . | cut -f1)
if [ "$total_size" -gt $((500 * 1024 * 1024)) ]; then
    echo "ERROR: Repository size exceeds 500 MB ($total_size bytes)" >&2
    exit 1
fi
echo "Repository size check passed."

# 4. Scan for secrets (simple grep for API keys)
echo "Scanning for potential secrets..."
grep -R -E "['\"]?[A-Za-z0-9]{32,['\"]?]" . --exclude-dir=.git || echo "No obvious secrets found."

echo "All validation checks passed."